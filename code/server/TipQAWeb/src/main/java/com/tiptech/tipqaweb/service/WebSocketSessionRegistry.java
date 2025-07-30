// LINT_TAG WEBSOCKET_SESSION_REGISTRY_WITH_REDIS_CLUSTERING
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.util.NodeStatus;
import com.tiptech.tipqaweb.dto.SessionEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;

@Service
public class WebSocketSessionRegistry {

    private static final Logger logger = LoggerFactory.getLogger(WebSocketSessionRegistry.class);
    private static final String SESSION_KEY_PREFIX = "websocket:session:";
    private static final String NODE_SESSIONS_KEY_PREFIX = "websocket:node:sessions:";
    private static final String GLOBAL_SESSION_COUNT_KEY = "websocket:global:session:count";
    private static final long SESSION_EXPIRY_SECONDS = 3600; // 1 hour

    private final RedisTemplate<String, Object> redisTemplate;
    private final RedisTemplate<String, String> stringRedisTemplate;
    private final ChannelTopic sessionEventsTopic;
    private final ObjectMapper objectMapper;
    
    // Local cache for fast access
    private final Map<String, SessionInfo> localSessions = new ConcurrentHashMap<>();
    private final String currentNodeId;

    @Autowired
    public WebSocketSessionRegistry(
            RedisTemplate<String, Object> redisTemplate,
            RedisTemplate<String, String> stringRedisTemplate,
            ChannelTopic sessionEventsTopic,
            ObjectMapper objectMapper) {
        this.redisTemplate = redisTemplate;
        this.stringRedisTemplate = stringRedisTemplate;
        this.sessionEventsTopic = sessionEventsTopic;
        this.objectMapper = objectMapper;
        this.currentNodeId = NodeStatus.getNodeId();
    }

    public void registerSession(String sessionId, String userId) {
        try {
            SessionInfo sessionInfo = new SessionInfo(sessionId, userId, currentNodeId);
            
            // Store in local cache
            localSessions.put(sessionId, sessionInfo);
            
            // Store in Redis with expiration
            String sessionKey = SESSION_KEY_PREFIX + sessionId;
            redisTemplate.opsForValue().set(sessionKey, sessionInfo, SESSION_EXPIRY_SECONDS, TimeUnit.SECONDS);
            
            // Add to node's session set
            String nodeSessionsKey = NODE_SESSIONS_KEY_PREFIX + currentNodeId;
            redisTemplate.opsForSet().add(nodeSessionsKey, sessionId);
            redisTemplate.expire(nodeSessionsKey, SESSION_EXPIRY_SECONDS, TimeUnit.SECONDS);
            
            // Increment global session count
            redisTemplate.opsForValue().increment(GLOBAL_SESSION_COUNT_KEY);
            
            // Publish session created event
            publishSessionEvent(new SessionEvent(sessionId, currentNodeId, "SESSION_CREATED", userId));
            
            logger.info("Registered WebSocket session {} for user {} on node {}", sessionId, userId, currentNodeId);
            
        } catch (Exception e) {
            logger.error("Error registering session {}: {}", sessionId, e.getMessage(), e);
        }
    }

    public void unregisterSession(String sessionId) {
        try {
            SessionInfo sessionInfo = localSessions.remove(sessionId);
            
            if (sessionInfo != null) {
                // Remove from Redis
                String sessionKey = SESSION_KEY_PREFIX + sessionId;
                redisTemplate.delete(sessionKey);
                
                // Remove from node's session set
                String nodeSessionsKey = NODE_SESSIONS_KEY_PREFIX + currentNodeId;
                redisTemplate.opsForSet().remove(nodeSessionsKey, sessionId);
                
                // Decrement global session count
                redisTemplate.opsForValue().decrement(GLOBAL_SESSION_COUNT_KEY);
                
                // Publish session destroyed event
                publishSessionEvent(new SessionEvent(sessionId, currentNodeId, "SESSION_DESTROYED", sessionInfo.getUserId()));
                
                logger.info("Unregistered WebSocket session {} for user {} from node {}", 
                    sessionId, sessionInfo.getUserId(), currentNodeId);
            }
            
        } catch (Exception e) {
            logger.error("Error unregistering session {}: {}", sessionId, e.getMessage(), e);
        }
    }

    public void registerRemoteSession(String sessionId, String nodeId) {
        if (!currentNodeId.equals(nodeId)) {
            try {
                String sessionKey = SESSION_KEY_PREFIX + sessionId;
                SessionInfo sessionInfo = (SessionInfo) redisTemplate.opsForValue().get(sessionKey);
                
                if (sessionInfo != null) {
                    logger.debug("Registered remote session {} from node {}", sessionId, nodeId);
                }
            } catch (Exception e) {
                logger.error("Error registering remote session {}: {}", sessionId, e.getMessage(), e);
            }
        }
    }

    public void unregisterRemoteSession(String sessionId) {
        logger.debug("Remote session {} was destroyed", sessionId);
    }

    public void updateSessionHeartbeat(String sessionId) {
        try {
            SessionInfo sessionInfo = localSessions.get(sessionId);
            if (sessionInfo != null) {
                sessionInfo.setLastActivity(new Date());
                
                // Update Redis with new heartbeat
                String sessionKey = SESSION_KEY_PREFIX + sessionId;
                redisTemplate.opsForValue().set(sessionKey, sessionInfo, SESSION_EXPIRY_SECONDS, TimeUnit.SECONDS);
                
                // Publish heartbeat event
                publishSessionEvent(new SessionEvent(sessionId, currentNodeId, "HEARTBEAT", sessionInfo.getUserId()));
                
                logger.debug("Updated heartbeat for session {}", sessionId);
            }
        } catch (Exception e) {
            logger.error("Error updating heartbeat for session {}: {}", sessionId, e.getMessage(), e);
        }
    }

    public boolean isSessionActive(String sessionId) {
        // Check local cache first
        if (localSessions.containsKey(sessionId)) {
            return true;
        }
        
        // Check Redis for global session state
        try {
            String sessionKey = SESSION_KEY_PREFIX + sessionId;
            return redisTemplate.hasKey(sessionKey);
        } catch (Exception e) {
            logger.error("Error checking session activity for {}: {}", sessionId, e.getMessage(), e);
            return false;
        }
    }

    public Set<String> getLocalSessions() {
        return new HashSet<>(localSessions.keySet());
    }

    public Set<String> getGlobalSessions() {
        try {
            Set<String> allSessions = new HashSet<>();
            Set<String> sessionKeys = redisTemplate.keys(SESSION_KEY_PREFIX + "*");
            
            if (sessionKeys != null) {
                for (String key : sessionKeys) {
                    allSessions.add(key.substring(SESSION_KEY_PREFIX.length()));
                }
            }
            
            return allSessions;
        } catch (Exception e) {
            logger.error("Error retrieving global sessions: {}", e.getMessage(), e);
            return new HashSet<>();
        }
    }

    public int getGlobalSessionCount() {
        try {
            String countStr = stringRedisTemplate.opsForValue().get(GLOBAL_SESSION_COUNT_KEY);
            return countStr != null ? Integer.parseInt(countStr) : 0;
        } catch (Exception e) {
            logger.error("Error retrieving global session count: {}", e.getMessage(), e);
            return 0;
        }
    }

    public Set<String> getSessionsForNode(String nodeId) {
        try {
            String nodeSessionsKey = NODE_SESSIONS_KEY_PREFIX + nodeId;
            Set<Object> sessions = redisTemplate.opsForSet().members(nodeSessionsKey);
            
            Set<String> sessionIds = new HashSet<>();
            if (sessions != null) {
                for (Object session : sessions) {
                    sessionIds.add(session.toString());
                }
            }
            
            return sessionIds;
        } catch (Exception e) {
            logger.error("Error retrieving sessions for node {}: {}", nodeId, e.getMessage(), e);
            return new HashSet<>();
        }
    }

    private void publishSessionEvent(SessionEvent event) {
        try {
            String message = objectMapper.writeValueAsString(event);
            stringRedisTemplate.convertAndSend(sessionEventsTopic.getTopic(), message);
        } catch (Exception e) {
            logger.error("Error publishing session event: {}", e.getMessage(), e);
        }
    }

    public static class SessionInfo {
        private String sessionId;
        private String userId;
        private String nodeId;
        private Date createdAt;
        private Date lastActivity;

        public SessionInfo() {
        }

        public SessionInfo(String sessionId, String userId, String nodeId) {
            this.sessionId = sessionId;
            this.userId = userId;
            this.nodeId = nodeId;
            this.createdAt = new Date();
            this.lastActivity = new Date();
        }

        // Getters and setters
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getNodeId() { return nodeId; }
        public void setNodeId(String nodeId) { this.nodeId = nodeId; }
        
        public Date getCreatedAt() { return createdAt; }
        public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }
        
        public Date getLastActivity() { return lastActivity; }
        public void setLastActivity(Date lastActivity) { this.lastActivity = lastActivity; }
    }
}