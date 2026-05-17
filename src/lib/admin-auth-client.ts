const PASSWORD_KEY = 'admin-password';
const REMEMBER_KEY = 'admin-remember';

export function getRememberMePreference(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    localStorage.getItem(REMEMBER_KEY) === '1' ||
    !!localStorage.getItem(PASSWORD_KEY)
  );
}

export function setRememberMePreference(remember: boolean) {
  if (typeof window === 'undefined') return;
  if (remember) {
    localStorage.setItem(REMEMBER_KEY, '1');
  } else {
    localStorage.removeItem(REMEMBER_KEY);
    localStorage.removeItem(PASSWORD_KEY);
  }
}

/** Password saved for “remember me” (survives browser restart). */
export function getPersistedAdminPassword(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(PASSWORD_KEY);
}

/** Password for the current browser tab/session. */
export function getSessionAdminPassword(): string | null {
  if (typeof window === 'undefined') return null;
  return sessionStorage.getItem(PASSWORD_KEY);
}

/** Used for API calls: current session first, then remembered password. */
export function getStoredAdminPassword(): string | null {
  return getSessionAdminPassword() ?? getPersistedAdminPassword();
}

export function setStoredAdminPassword(password: string, remember: boolean) {
  sessionStorage.setItem(PASSWORD_KEY, password);
  if (remember) {
    localStorage.setItem(PASSWORD_KEY, password);
    localStorage.setItem(REMEMBER_KEY, '1');
  } else {
    localStorage.removeItem(PASSWORD_KEY);
    localStorage.removeItem(REMEMBER_KEY);
  }
}

export function clearStoredAdminPassword() {
  sessionStorage.removeItem(PASSWORD_KEY);
  localStorage.removeItem(PASSWORD_KEY);
  localStorage.removeItem(REMEMBER_KEY);
}
