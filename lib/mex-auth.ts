import { timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

export function isMexAuthorized(request: NextRequest): boolean {
  const expected = process.env.MEX_API_TOKEN;
  const provided = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!expected || !provided) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(provided);
  return a.length === b.length && timingSafeEqual(a, b);
}
