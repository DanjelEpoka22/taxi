// GET /api/settings: të dhënat publike që shfaqen në faqe.
import { getStore } from "@netlify/blobs";

export default async () => {
  const store = getStore({ name: "taxi-luli", consistency: "strong" });
  const data = (await store.get("settings", { type: "json" })) ?? {};
  return Response.json({ ok: true, data }, { headers: { "Cache-Control": "no-store" } });
};

export const config = { path: "/api/settings", method: "GET" };
