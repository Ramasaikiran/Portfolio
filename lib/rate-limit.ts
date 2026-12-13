const hits = new Map<string, number[]>();

/**
 * Best-effort sliding-window limiter. State lives in one server instance, so on
 * serverless it slows casual abuse but is not a hard guarantee. Use a shared
 * store (for example Upstash Redis) if you need strict limits.
 */
export function isRateLimited(
    key: string,
    limit = 5,
    windowMs = 60 * 60 * 1000,
    now = Date.now()
): boolean {
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);

    if (recent.length >= limit) {
        hits.set(key, recent);
        return true;
    }

    recent.push(now);
    hits.set(key, recent);

    if (hits.size > 500) {
        for (const [storedKey, times] of hits) {
            if (times.every((time) => now - time >= windowMs)) hits.delete(storedKey);
        }
    }
    return false;
}
