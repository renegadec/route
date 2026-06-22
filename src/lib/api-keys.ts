import { randomBytes } from "crypto";
import bcrypt from "bcryptjs";

const KEY_PREFIX = "route_";
const KEY_BYTES = 24; // 48 hex chars = ~256 bits
const SALT_ROUNDS = 10;

/**
 * Generate a new API key in format: route_<48-hex-chars>
 * Returns the full key (show once) and a bcrypt hash (store).
 */
export function generateApiKey(): { fullKey: string; hash: string; prefix: string } {
  const raw = randomBytes(KEY_BYTES).toString("hex");
  const fullKey = `${KEY_PREFIX}${raw}`;
  const prefix = fullKey.slice(0, 8);
  const hash = bcrypt.hashSync(fullKey, SALT_ROUNDS);
  return { fullKey, hash, prefix };
}

/**
 * Verify a full API key against a stored bcrypt hash.
 */
export function verifyApiKey(fullKey: string, hash: string): boolean {
  return bcrypt.compareSync(fullKey, hash);
}

/**
 * Extract API key from Authorization header.
 */
export function extractApiKey(authHeader: string | null): string | null {
  if (!authHeader) return null;
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1] : null;
}
