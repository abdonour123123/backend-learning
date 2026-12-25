import redisClient from "./utils/redis.js";

const cacheMiddleware =
  (key, ttl = 60) =>
  async (req, res, next) => {
    try {
      const cachedData = await redisClient.get(key);

      if (cachedData !== null) {
        return res.status(200).json(cachedData);
      } else {
        const originalJson = res.json.bind(res);
        res.json = (body) => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            redisClient
              .set(key, body, { ex: ttl })
              .catch((error) => console.error("Redis cache error:", error));
          }

          return originalJson(body);
        };
        next();
      }
    } catch (error) {
      console.error("Redis cache unavailable:", error);
      next();
    }
  };

export default cacheMiddleware;
