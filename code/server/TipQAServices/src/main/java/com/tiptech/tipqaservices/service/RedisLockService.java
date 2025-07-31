package com.tiptech.tipqaservices.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.*;
import java.util.concurrent.TimeUnit;

@Service
public class RedisLockService {

    private static final Logger logger = LogManager.getLogger(RedisLockService.class);

    @Autowired
    private RedisTemplate<String, String> redisTemplate;

    private static final String LOCK_PREFIX = "distributed_lock:";
    private static final String LOCK_CHANNEL = "lock_record";
    private static final String LOCK_INFO_PREFIX = "lock_info:";
    
    // Lua script for atomic lock acquisition
    private static final String ACQUIRE_LOCK_SCRIPT = 
        "local key = KEYS[1] " +
        "local value = ARGV[1] " +
        "local expiry = ARGV[2] " +
        "if redis.call('EXISTS', key) == 0 then " +
        "  redis.call('SET', key, value, 'EX', expiry) " +
        "  return 1 " +
        "else " +
        "  local currentValue = redis.call('GET', key) " +
        "  if currentValue == value then " +
        "    redis.call('EXPIRE', key, expiry) " +
        "    return 1 " +
        "  else " +
        "    return 0 " +
        "  end " +
        "end";

    // Lua script for atomic lock release
    private static final String RELEASE_LOCK_SCRIPT = 
        "local key = KEYS[1] " +
        "local value = ARGV[1] " +
        "if redis.call('GET', key) == value then " +
        "  return redis.call('DEL', key) " +
        "else " +
        "  return 0 " +
        "end";

    // Lua script for lock extension
    private static final String EXTEND_LOCK_SCRIPT = 
        "local key = KEYS[1] " +
        "local value = ARGV[1] " +
        "local expiry = ARGV[2] " +
        "if redis.call('GET', key) == value then " +
        "  redis.call('EXPIRE', key, expiry) " +
        "  return 1 " +
        "else " +
        "  return 0 " +
        "end";

    public boolean acquireDistributedLock(String lockKey, String userId, String sessionId, int timeoutSeconds) {
        try {
            String redisKey = LOCK_PREFIX + lockKey;
            String lockValue = buildLockValue(userId, sessionId);
            
            DefaultRedisScript<Long> script = new DefaultRedisScript<>();
            script.setScriptText(ACQUIRE_LOCK_SCRIPT);
            script.setResultType(Long.class);
            
            Long result = redisTemplate.execute(script, 
                Collections.singletonList(redisKey), 
                lockValue, 
                String.valueOf(timeoutSeconds));
            
            boolean acquired = result != null && result == 1L;
            
            if (acquired) {
                // Store lock metadata
                storeLockInfo(lockKey, userId, sessionId, timeoutSeconds);
                logger.debug("Distributed lock acquired: {} by {}:{}", lockKey, userId, sessionId);
            } else {
                logger.debug("Failed to acquire distributed lock: {} by {}:{}", lockKey, userId, sessionId);
            }
            
            return acquired;
            
        } catch (Exception e) {
            logger.error("Error acquiring distributed lock {}: {}", lockKey, e.getMessage(), e);
            return false;
        }
    }

    public boolean releaseDistributedLock(String lockKey, String userId, String sessionId) {
        try {
            String redisKey = LOCK_PREFIX + lockKey;
            String lockValue = buildLockValue(userId, sessionId);
            
            DefaultRedisScript<Long> script = new DefaultRedisScript<>();
            script.setScriptText(RELEASE_LOCK_SCRIPT);
            script.setResultType(Long.class);
            
            Long result = redisTemplate.execute(script, 
                Collections.singletonList(redisKey), 
                lockValue);
            
            boolean released = result != null && result == 1L;
            
            if (released) {
                // Remove lock metadata
                removeLockInfo(lockKey);
                logger.debug("Distributed lock released: {} by {}:{}", lockKey, userId, sessionId);
            } else {
                logger.debug("Failed to release distributed lock: {} by {}:{} (may have been expired or owned by others)", 
                    lockKey, userId, sessionId);
            }
            
            return released;
            
        } catch (Exception e) {
            logger.error("Error releasing distributed lock {}: {}", lockKey, e.getMessage(), e);
            return false;
        }
    }

    public boolean updateLockActivity(String lockKey, String userId, String sessionId) {
        try {
            String redisKey = LOCK_PREFIX + lockKey;
            String lockValue = buildLockValue(userId, sessionId);
            int extendSeconds = 300; // Extend by 5 minutes
            
            DefaultRedisScript<Long> script = new DefaultRedisScript<>();
            script.setScriptText(EXTEND_LOCK_SCRIPT);
            script.setResultType(Long.class);
            
            Long result = redisTemplate.execute(script, 
                Collections.singletonList(redisKey), 
                lockValue, 
                String.valueOf(extendSeconds));
            
            boolean extended = result != null && result == 1L;
            
            if (extended) {
                // Update lock metadata
                updateLockInfo(lockKey, userId, sessionId);
                logger.debug("Distributed lock activity updated: {} by {}:{}", lockKey, userId, sessionId);
            }
            
            return extended;
            
        } catch (Exception e) {
            logger.error("Error updating distributed lock activity {}: {}", lockKey, e.getMessage(), e);
            return false;
        }
    }

    public boolean isLockHeld(String lockKey, String userId, String sessionId) {
        try {
            String redisKey = LOCK_PREFIX + lockKey;
            String expectedValue = buildLockValue(userId, sessionId);
            String actualValue = redisTemplate.opsForValue().get(redisKey);
            
            return expectedValue.equals(actualValue);
            
        } catch (Exception e) {
            logger.error("Error checking distributed lock {}: {}", lockKey, e.getMessage(), e);
            return false;
        }
    }

    public Map<String, String> getLockInfo(String lockKey) {
        try {
            String infoKey = LOCK_INFO_PREFIX + lockKey;
            return redisTemplate.opsForHash().entries(infoKey);
            
        } catch (Exception e) {
            logger.error("Error getting lock info {}: {}", lockKey, e.getMessage(), e);
            return new HashMap<>();
        }
    }

    public void publishLockEvent(String eventType, String recordType, String recordId, String message) {
        try {
            Map<String, Object> event = new HashMap<>();
            event.put("eventType", eventType);
            event.put("recordType", recordType);
            event.put("recordId", recordId);
            event.put("message", message);
            event.put("timestamp", System.currentTimeMillis());
            
            // Convert to JSON string (simplified)
            String eventJson = String.format(
                "{\"eventType\":\"%s\",\"recordType\":\"%s\",\"recordId\":\"%s\",\"message\":\"%s\",\"timestamp\":%d}",
                eventType, recordType, recordId, message, System.currentTimeMillis());
            
            redisTemplate.convertAndSend(LOCK_CHANNEL, eventJson);
            logger.debug("Published lock event: {}", eventJson);
            
        } catch (Exception e) {
            logger.error("Error publishing lock event: {}", e.getMessage(), e);
        }
    }

    public int cleanupExpiredLocks() {
        try {
            // Find all lock keys
            Set<String> lockKeys = redisTemplate.keys(LOCK_PREFIX + "*");
            int cleanedCount = 0;
            
            if (lockKeys != null) {
                for (String key : lockKeys) {
                    Long ttl = redisTemplate.getExpire(key, TimeUnit.SECONDS);
                    if (ttl != null && ttl <= 0) {
                        // Lock is expired, remove it
                        redisTemplate.delete(key);
                        
                        // Also remove metadata
                        String lockKey = key.substring(LOCK_PREFIX.length());
                        removeLockInfo(lockKey);
                        
                        cleanedCount++;
                    }
                }
            }
            
            // Cleanup orphaned lock info
            Set<String> infoKeys = redisTemplate.keys(LOCK_INFO_PREFIX + "*");
            if (infoKeys != null) {
                for (String infoKey : infoKeys) {
                    String lockKey = infoKey.substring(LOCK_INFO_PREFIX.length());
                    String lockRedisKey = LOCK_PREFIX + lockKey;
                    
                    if (!redisTemplate.hasKey(lockRedisKey)) {
                        redisTemplate.delete(infoKey);
                        cleanedCount++;
                    }
                }
            }
            
            if (cleanedCount > 0) {
                logger.info("Cleaned up {} expired distributed locks", cleanedCount);
            }
            
            return cleanedCount;
            
        } catch (Exception e) {
            logger.error("Error during distributed lock cleanup: {}", e.getMessage(), e);
            return 0;
        }
    }

    public List<String> getActiveDistributedLocks() {
        try {
            Set<String> lockKeys = redisTemplate.keys(LOCK_PREFIX + "*");
            List<String> activeLocks = new ArrayList<>();
            
            if (lockKeys != null) {
                for (String key : lockKeys) {
                    Long ttl = redisTemplate.getExpire(key, TimeUnit.SECONDS);
                    if (ttl != null && ttl > 0) {
                        String lockKey = key.substring(LOCK_PREFIX.length());
                        activeLocks.add(lockKey);
                    }
                }
            }
            
            return activeLocks;
            
        } catch (Exception e) {
            logger.error("Error getting active distributed locks: {}", e.getMessage(), e);
            return new ArrayList<>();
        }
    }

    public boolean forceReleaseDistributedLock(String lockKey) {
        try {
            String redisKey = LOCK_PREFIX + lockKey;
            boolean deleted = redisTemplate.delete(redisKey);
            
            if (deleted) {
                removeLockInfo(lockKey);
                logger.warn("Distributed lock forcibly released: {}", lockKey);
            }
            
            return deleted;
            
        } catch (Exception e) {
            logger.error("Error force releasing distributed lock {}: {}", lockKey, e.getMessage(), e);
            return false;
        }
    }

    private String buildLockValue(String userId, String sessionId) {
        return userId + ":" + sessionId + ":" + System.currentTimeMillis();
    }

    private void storeLockInfo(String lockKey, String userId, String sessionId, int timeoutSeconds) {
        try {
            String infoKey = LOCK_INFO_PREFIX + lockKey;
            Map<String, String> lockInfo = new HashMap<>();
            lockInfo.put("userId", userId);
            lockInfo.put("sessionId", sessionId);
            lockInfo.put("acquiredTime", String.valueOf(System.currentTimeMillis()));
            lockInfo.put("timeoutSeconds", String.valueOf(timeoutSeconds));
            
            redisTemplate.opsForHash().putAll(infoKey, lockInfo);
            redisTemplate.expire(infoKey, Duration.ofSeconds(timeoutSeconds + 60)); // Keep info a bit longer
            
        } catch (Exception e) {
            logger.error("Error storing lock info for {}: {}", lockKey, e.getMessage(), e);
        }
    }

    private void updateLockInfo(String lockKey, String userId, String sessionId) {
        try {
            String infoKey = LOCK_INFO_PREFIX + lockKey;
            redisTemplate.opsForHash().put(infoKey, "lastActivity", String.valueOf(System.currentTimeMillis()));
            
        } catch (Exception e) {
            logger.error("Error updating lock info for {}: {}", lockKey, e.getMessage(), e);
        }
    }

    private void removeLockInfo(String lockKey) {
        try {
            String infoKey = LOCK_INFO_PREFIX + lockKey;
            redisTemplate.delete(infoKey);
            
        } catch (Exception e) {
            logger.error("Error removing lock info for {}: {}", lockKey, e.getMessage(), e);
        }
    }
}