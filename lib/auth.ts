import crypto from "crypto";
import { users, User } from "@/lib/data";

const sessionStore = new Map<string, { userId: string; expires: number }>();
const SESSION_COOKIE = "saas-session";
const ONE_DAY = 60 * 60 * 24;

export function signIn(email: string, password: string) {
  const user = users.find((item) => item.email === email && item.password === password);
  if (!user) {
    return null;
  }

  const token = crypto.randomUUID();
  sessionStore.set(token, {
    userId: user.id,
    expires: Date.now() + ONE_DAY * 1000,
  });

  return { token, user };
}

export function getUserBySessionToken(token: string) {
  const session = sessionStore.get(token);
  if (!session || session.expires < Date.now()) {
    sessionStore.delete(token);
    return null;
  }

  return users.find((user) => user.id === session.userId) || null;
}

export function getSessionTokenFromCookie(cookieHeader?: string | null) {
  if (!cookieHeader) {
    return null;
  }

  const cookies = cookieHeader
    .split(";")
    .map((value) => value.trim())
    .map((pair) => pair.split("="))
    .reduce<Record<string, string>>((acc, [name, value]) => {
      acc[name] = value;
      return acc;
    }, {});

  return cookies[SESSION_COOKIE] || null;
}

export function getSessionFromCookie(cookieHeader?: string | null) {
  const token = getSessionTokenFromCookie(cookieHeader);
  return token ? getUserBySessionToken(token) : null;
}

export function signOut(token: string) {
  sessionStore.delete(token);
}

export { SESSION_COOKIE };
