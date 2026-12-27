// /api/driver: hyrja e shoferit dhe ruajtja e të dhënave.
// Fjalëkalimi vjen nga variabla DRIVER_PASSWORD te Netlify, asnjëherë nga kodi.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { getStore } from "@netlify/blobs";

const COOKIE = "luli_session";
const MAX_AGE = 60 * 60 * 24 * 180; // gjashtë muaj
const ROUTES = ["rinas", "tirane", "durres", "cerrik", "berat", "pogradec"];

const reply = (status, body = {}, headers = {}) =>
  Response.json({ ok: status === 200, ...body }, { status, headers: { "Cache-Control": "no-store", ...headers } });

const sha = (v) => createHash("sha256").update(String(v)).digest();
const same = (a, b) => timingSafeEqual(sha(a), sha(b));

// Sesioni është "skadimi.nënshkrimi". Ndryshimi i fjalëkalimit i mbyll të gjitha sesionet.
const sign = (exp, secret) => createHmac("sha256", secret).update(`luli-session:${exp}`).digest("hex");
const cookie = (value, age) => `${COOKIE}=${value}; Path=/api; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`;

function loggedIn(req, secret) {
  const raw = (req.headers.get("cookie") ?? "").split(/;\s*/).find((c) => c.startsWith(COOKIE + "="));
  const [exp, mac] = (raw?.slice(COOKIE.length + 1) ?? "").split(".");
  return Boolean(exp && mac) && Number(exp) > Date.now() / 1000 && same(mac, sign(exp, secret));
}

// Pranon vetëm fushat e njohura, me formë të saktë. Kthen null kur diçka nuk shkon.
function clean(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const out = {};
  const rules = {
    phone: /^(355\d{8,9})?$/,
    status: /^(free|busy|rest)?$/,
    day: /^(\d{4}-\d{2}-\d{2})?$/,
    ig: /^(https:\/\/\S{1,300})?$/,
    fb: /^(https:\/\/\S{1,300})?$/,
    map: /^(https:\/\/\S{1,300})?$/,
  };
  for (const [key, rule] of Object.entries(rules)) {
    if (!(key in input)) continue;
    if (typeof input[key] !== "string" || !rule.test(input[key])) return null;
    out[key] = input[key];
  }
  if ("notice" in input) {
    if (typeof input.notice !== "string" || input.notice.length > 160) return null;
    out.notice = input.notice.trim();
  }
  if ("prices" in input) {
    if (!input.prices || typeof input.prices !== "object") return null;
    out.prices = {};
    for (const route of ROUTES) {
      const price = input.prices[route];
      if (price === undefined) continue;
      if (!Number.isInteger(price) || price < 1 || price > 999999) return null;
      out.prices[route] = price;
    }
  }
  return out;
}

export default async (req) => {
  const secret = process.env.DRIVER_PASSWORD;
  if (!secret) return reply(503);
  if (req.method === "GET") return reply(loggedIn(req, secret) ? 200 : 401);

  // Kërkesat pranohen vetëm nga vetë faqja.
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(req.url).host) return reply(403);

  let body;
  try { body = await req.json(); } catch { return reply(400); }

  if (body?.action === "login") {
    if (typeof body.password !== "string" || !same(body.password, secret)) return reply(401);
    const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
    return reply(200, {}, { "Set-Cookie": cookie(`${exp}.${sign(exp, secret)}`, MAX_AGE) });
  }
  if (body?.action === "logout") return reply(200, {}, { "Set-Cookie": cookie("", 0) });
  if (body?.action !== "save") return reply(400);
  if (!loggedIn(req, secret)) return reply(401);

  const changes = clean(body.data);
  if (!changes) return reply(400);
  const store = getStore({ name: "taxi-luli", consistency: "strong" });
  const data = { ...((await store.get("settings", { type: "json" })) ?? {}), ...changes };
  await store.setJSON("settings", data);
  return reply(200, { data });
};

export const config = {
  path: "/api/driver",
  method: ["GET", "POST"],
  rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
