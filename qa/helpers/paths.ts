// qa/helpers/paths.ts
import type { APIRequestContext, APIResponse } from '@playwright/test';

/** Endpoints candidatos comunes (ajústalos si ya conoces los reales) */
export const CANDIDATES = {
  login:     ['/api/auth/login', '/api/login', '/auth/login', '/api/sessions'],
  me:        ['/api/auth/me', '/api/me', '/auth/me', '/api/users/me'],
  projects:  ['/api/projects', '/api/project', '/api/items', '/projects'],
  health:    ['/api/health', '/health', '/api/status'],
};

export async function postFirstAvailable(api: APIRequestContext, paths: string[], data?: any)
: Promise<{ path: string; res: APIResponse } | null> {
  for (const p of paths) {
    const res = await api.post(p, data ? { data } : undefined);
    const s = res.status();
    if (s !== 404 && s !== 405) return { path: p, res };
  }
  return null;
}

export async function getFirstAvailable(api: APIRequestContext, paths: string[])
: Promise<{ path: string; res: APIResponse } | null> {
  for (const p of paths) {
    const res = await api.get(p);
    const s = res.status();
    if (s !== 404 && s !== 405) return { path: p, res };
  }
  return null;
}

export async function optionsFirstAvailable(api: APIRequestContext, paths: string[])
: Promise<{ path: string; res: APIResponse } | null> {
  for (const p of paths) {
    const res = await api.fetch(p, { method: 'OPTIONS' });
    const s = res.status();
    if (s !== 404 && s !== 405) return { path: p, res };
  }
  return null;
}

export async function tryParseJSON(res: APIResponse): Promise<any | null> {
  const ct = res.headers()['content-type'] || '';
  const text = await res.text();
  if (ct.includes('application/json')) {
    try { return JSON.parse(text); } catch { return null; }
  }
  return null;
}
