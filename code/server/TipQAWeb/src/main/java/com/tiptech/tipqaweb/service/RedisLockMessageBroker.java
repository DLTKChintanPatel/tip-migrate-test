package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import java.time.Duration;
import java.util.Date;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;

@Service
public class RedisLockMessageBroker {
    
    private static final Logger logger = LogManager.getLogger(RedisLockMessageBroker.class);
    private static final String LOCK_RECORD_CHANNEL = "lock_record";
    private static final String HEARTBEAT_CHANNEL = "server_heartbeat";
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private RedisMessageListenerContainer messageListenerContainer;
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Autowired(required = false)
    private RedisPerformanceOptimizer performanceOptimizer;
    
    @Value("${server.instance.id:${random.uuid}}")
    private String serverInstanceId;
    
    @Value("${redis.lock.channel.prefix:lock_record}")
    private String channelPrefix;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final ConcurrentHashMap<String, Long> serverHeartbeats = new ConcurrentHashMap<>();
    
    @PostConstruct
    public void initialize() {
        setupLockMessageListener();
        setupHeartbeatListener();
        startHeartbeat();
        logger.info("Redis Lock Message Broker initialized for server instance: {}", serverInstanceId);
    }
    
    @PreDestroy
    public void cleanup() {
        stopHeartbeat();
        logger.info("Redis Lock Message Broker cleanup completed for server instance: {}", serverInstanceId);
    }
    
    private void setupLockMessageListener() {
        MessageListenerAdapter listenerAdapter = new MessageListenerAdapter(this, "handleLockMessage");
        ChannelTopic lockTopic = new ChannelTopic(LOCK_RECORD_CHANNEL);
        messageListenerContainer.addMessageListener(listenerAdapter, lockTopic);
        logger.info("Lock message listener registered for channel: {}", LOCK_RECORD_CHANNEL);
    }
    
    private void setupHeartbeatListener() {
        MessageListenerAdapter heartbeatAdapter = new MessageListenerAdapter(this, "handleHeartbeat");
        ChannelTopic heartbeatTopic = new ChannelTopic(HEARTBEAT_CHANNEL);
        messageListenerContainer.addMessageListener(heartbeatAdapter, heartbeatTopic);
        logger.info("Heartbeat listener registered for channel: {}", HEARTBEAT_CHANNEL);
    }
    
    public void publishLockEvent(String moduleCode, Long lockSN, String businessUnit, RecordLockStatusDTO lockStatus) {
        try {
            LockMessage lockMessage = new LockMessage();
            lockMessage.setModuleCode(moduleCode);
            lockMessage.setLockSN(lockSN);
            lockMessage.setBusinessUnit(businessUnit);
            lockMessage.setLockStatus(lockStatus);
            lockMessage.setServerInstanceId(serverInstanceId);
            lockMessage.setTimestamp(new Date());
            
            String messageJson = objectMapper.writeValueAsString(lockMessage);
            
            redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, messageJson);
            
            logger.debug("Published lock event to Redis - Module: {}, LockSN: {}, BusinessUnit: {}", 
                        moduleCode, lockSN, businessUnit);
            
            updateMetrics("lock_events_published", 1);
            
        } catch (JsonProcessingException e) {
            logger.error("Failed to serialize lock message for Redis publication", e);
        } catch (Exception e) {
            logger.error("Failed to publish lock event to Redis", e);
        }
    }
    
    public void handleLockMessage(String message) {
        try {
            LockMessage lockMessage = objectMapper.readValue(message, LockMessage.class);
            
            if (!serverInstanceId.equals(lockMessage.getServerInstanceId())) {
                String topic = lockMessage.getModuleCode() + lockMessage.getLockSN() + lockMessage.getBusinessUnit();
                
                messagingTemplate.convertAndSend(String.format("/topics/%s", topic), lockMessage.getLockStatus());
                
                logger.debug("Forwarded lock message to WebSocket clients - Topic: {}, From Server: {}", 
                           topic, lockMessage.getServerInstanceId());
                
                updateMetrics("lock_events_received", 1);
            }
            
        } catch (JsonProcessingException e) {
            logger.error("Failed to parse lock message from Redis", e);
        } catch (Exception e) {
            logger.error("Failed to handle lock message from Redis", e);
        }
    }
    
    private void startHeartbeat() {
        Thread heartbeatThread = new Thread(() -> {
            while (!Thread.currentThread().isInterrupted()) {
                try {
                    HeartbeatMessage heartbeat = new HeartbeatMessage();
                    heartbeat.setServerInstanceId(serverInstanceId);
                    heartbeat.setTimestamp(new Date());
                    heartbeat.setStatus("ACTIVE");
                    
                    String heartbeatJson = objectMapper.writeValueAsString(heartbeat);
                    redisTemplate.convertAndSend(HEARTBEAT_CHANNEL, heartbeatJson);
                    
                    cleanupStaleHeartbeats();
                    
                    Thread.sleep(30000); // Send heartbeat every 30 seconds
                    
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    break;
                } catch (Exception e) {
                    logger.error("Error sending heartbeat", e);
                }
            }
        });
        
        heartbeatThread.setName("Redis-Heartbeat-" + serverInstanceId);
        heartbeatThread.setDaemon(true);
        heartbeatThread.start();
        
        logger.info("Heartbeat thread started for server instance: {}", serverInstanceId);
    }
    
    private void stopHeartbeat() {
        try {
            HeartbeatMessage heartbeat = new HeartbeatMessage();
            heartbeat.setServerInstanceId(serverInstanceId);
            heartbeat.setTimestamp(new Date());
            heartbeat.setStatus("SHUTDOWN");
            
            String heartbeatJson = objectMapper.writeValueAsString(heartbeat);
            redisTemplate.convertAndSend(HEARTBEAT_CHANNEL, heartbeatJson);
            
        } catch (Exception e) {
            logger.error("Error sending shutdown heartbeat", e);
        }
    }
    
    public void handleHeartbeat(String message) {
        try {
            HeartbeatMessage heartbeat = objectMapper.readValue(message, HeartbeatMessage.class);
            
            if ("ACTIVE".equals(heartbeat.getStatus())) {
                serverHeartbeats.put(heartbeat.getServerInstanceId(), System.currentTimeMillis());
            } else if ("SHUTDOWN".equals(heartbeat.getStatus())) {
                serverHeartbeats.remove(heartbeat.getServerInstanceId());
                logger.info("Server instance shutdown detected: {}", heartbeat.getServerInstanceId());
            }
            
        } catch (Exception e) {
            logger.error("Failed to handle heartbeat message", e);
        }
    }
    
    private void cleanupStaleHeartbeats() {
        long staleThreshold = System.currentTimeMillis() - TimeUnit.MINUTES.toMillis(2);
        serverHeartbeats.entrySet().removeIf(entry -> {
            if (entry.getValue() < staleThreshold) {
                logger.warn("Removing stale server heartbeat: {}", entry.getKey());
                return true;
            }
            return false;
        });
    }
    
    private void updateMetrics(String metricName, long value) {
        try {
            String key = "metrics:" + serverInstanceId + ":" + metricName;
            
            if (performanceOptimizer != null) {
                performanceOptimizer.incrementMetric(key, value);
                performanceOptimizer.setWithExpiry(key + ":timestamp", System.currentTimeMillis(), Duration.ofHours(24).toMillis());
            } else {
                redisTemplate.opsForValue().increment(key, value);
                redisTemplate.expire(key, Duration.ofHours(24));
            }
        } catch (Exception e) {
            logger.debug("Failed to update metric: {}", metricName, e);
        }
    }
    
    public int getActiveServerCount() {
        return serverHeartbeats.size();
    }
    
    public boolean isRedisHealthy() {
        try {
            redisTemplate.opsForValue().set("health_check:" + serverInstanceId, "OK");
            redisTemplate.expire("health_check:" + serverInstanceId, Duration.ofMinutes(5));
            return true;
        } catch (Exception e) {
            logger.error("Redis health check failed", e);
            return false;
        }
    }
    
    public static class LockMessage {
        private String moduleCode;
        private Long lockSN;
        private String businessUnit;
        private RecordLockStatusDTO lockStatus;
        private String serverInstanceId;
        private Date timestamp;
        
        // Getters and setters
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        
        public Long getLockSN() { return lockSN; }
        public void setLockSN(Long lockSN) { this.lockSN = lockSN; }
        
        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
        
        public RecordLockStatusDTO getLockStatus() { return lockStatus; }
        public void setLockStatus(RecordLockStatusDTO lockStatus) { this.lockStatus = lockStatus; }
        
        public String getServerInstanceId() { return serverInstanceId; }
        public void setServerInstanceId(String serverInstanceId) { this.serverInstanceId = serverInstanceId; }
        
        public Date getTimestamp() { return timestamp; }
        public void setTimestamp(Date timestamp) { this.timestamp = timestamp; }
    }
    
    public static class HeartbeatMessage {
        private String serverInstanceId;
        private Date timestamp;
        private String status;
        
        // Getters and setters
        public String getServerInstanceId() { return serverInstanceId; }
        public void setServerInstanceId(String serverInstanceId) { this.serverInstanceId = serverInstanceId; }
        
        public Date getTimestamp() { return timestamp; }
        public void setTimestamp(Date timestamp) { this.timestamp = timestamp; }
        
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}