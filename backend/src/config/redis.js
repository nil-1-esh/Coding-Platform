const { createClient }  = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'memorable-tray-streamlined-40748.db.redis.io',
        port: 12942,
        reconnectStrategy: (retries) => {
            // Stop reconnecting after 1 retry to activate fallback quickly
            if (retries >= 1) {
                return false;
            }
            return 500;
        }
    }
});

const memoryCache = new Set();
let isConnected = false;

const originalConnect = redisClient.connect.bind(redisClient);
redisClient.connect = async function() {
    try {
        await originalConnect();
        isConnected = true;
        console.log("Redis Connected Successfully");
    } catch(err) {
        console.warn("⚠️ Failed to connect to Redis. Falling back to in-memory token store. Error:", err.message);
        isConnected = false;
        
        // Mock the client's methods so they don't throw ClientClosedError
        redisClient.exists = async function(key) {
            return memoryCache.has(key) ? 1 : 0;
        };
        redisClient.set = async function(key, value) {
            memoryCache.add(key);
            return 'OK';
        };
        redisClient.expireAt = async function(key, timestamp) {
            const delay = (timestamp * 1000) - Date.now();
            if (delay > 0) {
                setTimeout(() => {
                    memoryCache.delete(key);
                }, delay);
            } else {
                memoryCache.delete(key);
            }
            return 1;
        };
    }
};

redisClient.on('error', (err) => {
    // Suppress warnings in fallback mode, otherwise log them
    if (isConnected) {
        console.error('Redis Client Error:', err);
    }
});

module.exports = redisClient;