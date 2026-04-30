const cache = new Map();

class CacheService {
  /**
   * Set a value in the cache with an optional TTL (Time To Live) in seconds
   */
  static set(key, value, ttlSeconds = 60) {
    const expiry = Date.now() + (ttlSeconds * 1000);
    cache.set(key, { value, expiry });
  }

  /**
   * Get a value from the cache. Returns null if expired or missing.
   */
  static get(key) {
    const item = cache.get(key);
    if (!item) return null;

    if (Date.now() > item.expiry) {
      cache.delete(key);
      return null;
    }
    return item.value;
  }

  /**
   * Clear a specific key
   */
  static del(key) {
    cache.delete(key);
  }

  /**
   * Clear the entire cache
   */
  static clear() {
    cache.clear();
  }
}

module.exports = CacheService;
