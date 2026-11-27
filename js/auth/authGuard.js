// js/auth/authGuard.js
import { getSession, clearSession } from './login.js';
import { getAllowedTabs, ROLE_LABELS } from './permissions.js';

export function requireSession(redirectUrl = 'index.html') {
  const session = getSession();
  if (!session || !session.role) {
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
    return null;
  }
  return session;
}

export function canAccessTab(role, tabId) {
  const allowed = getAllowedTabs(role);
  return allowed.includes(tabId);
}

export function getRoleDisplayName(role, lang = 'ar') {
  const entry = ROLE_LABELS[role];
  if (!entry) return role || '';
  return entry[lang] || entry.ar;
}

export function logout(redirectUrl = 'index.html') {
  clearSession();
  if (redirectUrl) {
    window.location.href = redirectUrl;
  }
}