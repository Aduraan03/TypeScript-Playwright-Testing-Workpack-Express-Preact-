// qa/helpers/api.ts
import type { APIRequestContext, APIResponse } from '@playwright/test';

/**
 * Permite fijar rutas sin discovery vía variables de entorno:
 *   - API_REGISTER: p. ej. '/api/auth/register'
 *   - API_LOGIN:    p. ej. '/api/auth/login'
 *   - API_ME:       p. ej. '/api/auth/me'
 */
const ENV = {
  REGISTER: (process.env.API_REGISTER ?? '').trim() || null,
  LOGIN:    (process.env.API_LOGIN ?? '').trim() || null,
  ME:       (process.env.API_ME ?? '').trim() || null,
};

// Rutas candidatas comunes (se usan solo si no están definidas por ENV)
const REGISTER_CANDIDATES = [
  '/api/auth/register',
  '/api/register',
  '/auth/register',
  '/api/users/register',
  '/api/signup',
];

const LOGIN_CANDIDATES = [
  '/api/auth/login',
  '/api/login',
  '/auth/login',
  '/api/sessions',
];

const ME_CANDIDATES = [
  '/api/auth/me',
  '/api/me',
  '/auth/me',
  '/api/users/me',
];

/** POST: primer path que no dé 404/405. */
async function findPost(
  api: APIRequestContext,
  paths: string[],
  data?: any
): Promise<{ path: string; res: APIResponse } | null> {
  for (const p of paths) {
    const res = await api.post(p, data ? { data } : undefined);
    const s = res.status();
    if (s !== 404 && s !== 405) return { path: p, res };
  }
  return null;
}

/** GET: primer path que no dé 404/405. Si devuelve 200 text/html, se descarta (probable index del frontend). */
async function findGet(
  api: APIRequestContext,
  paths: string[]
): Promise<{ path: string; res: APIResponse } | null> {
  for (const p of paths) {
    const res = await api.get(p);
    const s = res.status();
    const ct = (res.headers()['content-type'] || '').toLowerCase();

    // Evita confundir HTML 200 (index.html del frontend) con un endpoint real
    if (s === 200 && ct.includes('text/html')) continue;

    if (s !== 404 && s !== 405) return { path: p, res };
  }
  return null;
}

/** Cache simple por worker para no re-sondear. */
let DISCOVERY:
  | { register: string | null; login: string | null; me: string | null }
  | null = null;

/** Resetea la cache (útil si cambias ENV en medio de una corrida). */
export function resetDiscovery() {
  DISCOVERY = null;
}

/** Descubre rutas reales respetando variables de entorno cuando estén definidas. */
export async function discoverPaths(api: APIRequestContext) {
  if (DISCOVERY) return DISCOVERY;

  // Si hay overrides por ENV, respétalos y evita discovery.
  if (ENV.REGISTER || ENV.LOGIN || ENV.ME) {
    DISCOVERY = {
      register: ENV.REGISTER,
      login: ENV.LOGIN,
      me: ENV.ME,
    };
    return DISCOVERY;
  }

  // Discovery por sondeo (no intrusivo)
  const reg = await findPost(api, REGISTER_CANDIDATES, { probe: true });
  const log = await findPost(api, LOGIN_CANDIDATES, { probe: true });
  const me = await findGet(api, ME_CANDIDATES);

  DISCOVERY = {
    register: reg?.path ?? null,
    login: log?.path ?? null,
    me: me?.path ?? null,
  };
  return DISCOVERY;
}

/** Helpers de alto nivel: devuelven null si la ruta no existe. */
export async function register(
  api: APIRequestContext,
  email: string,
  password: string
): Promise<APIResponse | null> {
  const { register } = await discoverPaths(api);
  if (!register) return null;
  return api.post(register, { data: { email, password } });
}

export async function login(
  api: APIRequestContext,
  email: string,
  password: string
): Promise<APIResponse | null> {
  const { login } = await discoverPaths(api);
  if (!login) return null;
  return api.post(login, { data: { email, password } });
}

export async function me(
  api: APIRequestContext,
  authHeader?: Record<string, string>
): Promise<APIResponse | null> {
  const { me } = await discoverPaths(api);
  if (!me) return null;
  return api.get(me, authHeader ? { headers: authHeader } : undefined);
}
