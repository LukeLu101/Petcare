// client/src/utils/api.js
import { getItem, setItem, removeItem } from './storage';

const API_BASE = (typeof process !== 'undefined' && process.env.API_BASE_URL)
  ? process.env.API_BASE_URL
  : 'http://localhost:3000';

const TOKEN_KEY = 'token';

// thin helpers that use the shared storage module
async function readToken() {
  try {
    return await getItem(TOKEN_KEY);
  } catch (e) {
    console.warn('[api] readToken error', e);
    return null;
  }
}
async function saveToken(token) {
  try {
    await setItem(TOKEN_KEY, token);
    console.log('[api] token saved');
  } catch (e) {
    console.error('[api] saveToken error', e);
  }
}
async function clearToken() {
  try {
    await removeItem(TOKEN_KEY);
    console.log('[api] token removed');
  } catch (e) {
    console.error('[api] clearToken error', e);
  }
}

async function request(path, method = 'GET', body = undefined) {
  const url = API_BASE + path;
  try {
    const token = await readToken();
    console.debug('[API DEBUG] token present=', !!token);

    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    console.debug('[API DEBUG] Request:', method, url, headers, body ? { body } : null);

const res = await fetch(url, {
  method,
  headers,
  body: body ? JSON.stringify(body) : undefined,
});

    const text = await res.text().catch(() => '');
    let parsed;
    try { parsed = text ? JSON.parse(text) : null; } catch (e) { parsed = text; }

    console.debug('[API DEBUG] Response:', res.status, parsed);

    if (res.status === 204) return null;

    if (!res.ok) {
      const msg = parsed && (parsed.error || parsed.message) ? (parsed.error || parsed.message) :
                  (typeof parsed === 'string' ? parsed : `HTTP ${res.status}`);
      const error = new Error(msg);
      error.status = res.status;
      error.body = parsed;

      // Clear stored token on 401 so stale tokens don't cause repeated failures
      if (res.status === 401) {
        console.warn('[API DEBUG] 401 detected — clearing token');
        await clearToken();
      }

      throw error;
    }

    return parsed;
  } catch (err) {
    console.error('[API DEBUG] request error', err);
    throw err;
  }
}

/* Authentication helpers */
export async function signup(username, password) {
  const json = await request('/api/auth/signup', 'POST', { username, password });
  if (json && json.token) await saveToken(json.token);
  return json;
}

export async function login(username, password) {
  const json = await request('/api/auth/login', 'POST', { username, password });
  if (json && json.token) await saveToken(json.token);
  return json;
}

export async function logout() {
  await clearToken();
}

/* Resource calls */
export async function getPets() {
  return await request('/api/pets', 'GET');
}

export async function getPet(id) {
  return await request(`/api/pets/${id}`, 'GET');
}

export async function createPet(payload) {
  return await request('/api/pets', 'POST', payload);
}

export async function updatePet(id, payload) {
  return await request(`/api/pets/${id}`, 'PUT', payload);
}

export async function deletePet(id) {
  return await request(`/api/pets/${id}`, 'DELETE');
}
