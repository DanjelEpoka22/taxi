// Lidhja me netlify/functions.
export async function api(path, body) {
  const res = await fetch(`/api/${path}`, {
    credentials: 'same-origin',
    ...(body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  const json = res.headers.get('content-type')?.includes('json') ? await res.json() : {};
  return { status: res.status, ok: res.ok && Boolean(json.ok), data: json.data };
}

export const today = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
};

// "Në rrugë" dhe "pushoj" skadojnë vetë të nesërmen.
export const liveStatus = (s) => (s.status === 'free' || s.day === today() ? s.status : '');
