export type Role = "admin" | "client";

export interface User {
  email: string;
  role: Role;
}

const STORAGE_KEY = "fs_user";

export function login(email: string, _password: string, role: Role): void {
  const user: User = { email, role };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getUser(): User | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function isLoggedIn(): boolean {
  return getUser() !== null;
}

export function requireAuth(redirectTo: string = "../../auth/login/login.html"): User {
  const user = getUser();
  if (!user) {
    window.location.href = redirectTo;
    throw new Error("Not authenticated");
  }
  return user;
}
