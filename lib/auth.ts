import jwt from "jsonwebtoken";
import { cookies, headers } from "next/headers";
import { connectDB } from "./db";
import User, { IUser } from "./models/User";
import { UserRole } from "./constants";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_development_secret_only";

export interface TokenPayload {
  userId: string;
  role: UserRole;
}

export const generateToken = (userId: string, role: UserRole): string => {
  return jwt.sign({ userId, role }, JWT_SECRET, { expiresIn: "24h" });
};

export const generateRefreshToken = (userId: string): string => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });
};

export const verifyToken = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch (err) {
    return null;
  }
};

async function getCookieDomain(): Promise<string | undefined> {
  try {
    const headerStore = await headers();
    const host = (
      headerStore.get("x-forwarded-host") ||
      headerStore.get("host") ||
      ""
    )
      .split(":")[0]
      .toLowerCase();

    if (host === "tears.co.in" || host.endsWith(".tears.co.in")) {
      return ".tears.co.in";
    }
  } catch {
    // Fallback to host-only cookie if headers are unavailable
  }
  return undefined;
}

export async function setAuthCookies(token: string, refreshToken: string) {
  const cookieStore = await cookies();
  const isProd = process.env.NODE_ENV === "production";
  const domain = await getCookieDomain();

  const baseOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax" as const,
    path: "/",
    ...(domain ? { domain } : {}),
  };

  cookieStore.set("token", token, {
    ...baseOptions,
    maxAge: 24 * 60 * 60,
  });

  cookieStore.set("refreshToken", refreshToken, {
    ...baseOptions,
    maxAge: 7 * 24 * 60 * 60,
  });
}

export async function clearAuthCookies() {
  const cookieStore = await cookies();
  const isProd = process.env.NODE_ENV === "production";
  const domain = await getCookieDomain();

  const hostOnlyOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax" as const,
    maxAge: 0,
    path: "/",
  };

  cookieStore.set("token", "", hostOnlyOptions);
  cookieStore.set("refreshToken", "", hostOnlyOptions);

  if (domain) {
    cookieStore.set("token", "", { ...hostOnlyOptions, domain });
    cookieStore.set("refreshToken", "", { ...hostOnlyOptions, domain });
  }
}

export async function getAuthenticatedUser(): Promise<IUser | null> {
  const cookieStore = await cookies();
  let token = cookieStore.get("token")?.value;
  const refreshToken = cookieStore.get("refreshToken")?.value;

  if (!token && !refreshToken) return null;

  await connectDB();

  let decoded = token ? verifyToken(token) : null;

  // Refresh token logic
  if (!decoded && refreshToken) {
    const refreshDecoded = verifyToken(refreshToken);
    if (refreshDecoded) {
      const user = await User.findById(refreshDecoded.userId);
      if (user && user.refreshToken === refreshToken) {
        token = generateToken(user._id.toString(), user.role);
        try {
          await setAuthCookies(token, refreshToken);
        } catch (cookieErr) {
          console.error("[Auth] Failed to refresh auth cookies:", cookieErr);
        }
        decoded = { userId: user._id.toString(), role: user.role };
      }
    }
  }

  if (!decoded) return null;

  try {
    const user = await User.findById(decoded.userId).select("-passwordHash -refreshToken");
    return user;
  } catch (err) {
    console.error("[Auth] User lookup failed:", err);
    return null;
  }
}
