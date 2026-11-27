// js/auth/login.js
import { supabase } from '../config/supabase.js';

const SESSION_KEY = 'awsa_erp_session';

export function getSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setSession(user, remember = true) {
  const payload = JSON.stringify(user);
  if (remember) {
    localStorage.setItem(SESSION_KEY, payload);
  } else {
    sessionStorage.setItem(SESSION_KEY, payload);
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}

export async function loginWithPin(pin) {
  const cleanPin = String(pin || '').trim();
  if (!cleanPin) {
    return { ok: false, error: 'pin_required' };
  }

  const { data, error } = await supabase
    .from('users')
    .select('id, name, role, pin_code, active')
    .eq('pin_code', cleanPin)
    .eq('active', true)
    .limit(1)
    .maybeSingle();

  if (error) {
    return { ok: false, error: 'db_error', details: error.message };
  }

  if (!data) {
    return { ok: false, error: 'invalid_pin' };
  }

  const sessionUser = {
    id: data.id,
    name: data.name,
    role: data.role,
    loggedInAt: new Date().toISOString(),
  };

  setSession(sessionUser, true);
  return { ok: true, user: sessionUser };
}