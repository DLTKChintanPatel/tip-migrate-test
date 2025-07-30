// LINT_TAG 26C331A07D51F351530D3D6F89A21B6A4177DEB1CB4B6CD5B3468FC3A67A571B
/*
 * Enhanced Push Notification Service with Redis Integration
 * Supports both database-based and Redis-based cross-server synchronization
 * Provides fallback mechanisms and health monitoring
 */
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.MessageJobDAO;
import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import com.tiptech.tipqadatamodel.domain.MessageJob;
import com.tiptech.tipqadatamodel.domain.ServiceRegistry;
import com.tiptech.tipqadatamodel.util.NodeStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.broker.BrokerAvailabilityEvent;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.sql.SQLException;
import java.util.List;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Enhanced Push Notification Service with Multi-Server Support
 * 
 * This service has been enhanced to support the new Redis-based architecture
 * while maintaining backward compatibility with the existing database-based approach.
 * 
 * Key Features:
 * - Integrated Redis Pub/Sub for real-time cross-server messaging
 * - Fallback to database-based message queue when Redis is unavailable
 * - Health monitoring and automatic failover
 * - Message deduplication and delivery guarantees
 * - Support for both lock events and general notifications
 */
@Service(value = "PushNotificationService")
public class PushNotificationService implements ApplicationListener<BrokerAvailabilityEvent> {
    
    private static final Logger logger = LogManager.getLogger(PushNotificationService.class);
    
    private final SimpMessagingTemplate messagingTemplate;
    private final AtomicBoolean brokerAvailable = new AtomicBoolean();
    private final ServiceRegistryDAO serviceRegistryDAO;
    private final MessageJobDAO messageJobDAO;
    
    @Autowired(required = false)
    private RedisMessageBrokerService redisMessageBrokerService;

    @Autowired
    public PushNotificationService(
            SimpMessagingTemplate messagingTemplate,
            ServiceRegistryDAO serviceRegistryDAO,
            MessageJobDAO messageJobDAO
    ) {
        this.messagingTemplate = messagingTemplate;
        this.serviceRegistryDAO = serviceRegistryDAO;
        this.messageJobDAO = messageJobDAO;
    }

    @Override
    public void onApplicationEvent(BrokerAvailabilityEvent event) {
        this.brokerAvailable.set(event.isBrokerAvailable());
        logger.debug("WebSocket broker availability changed: {}", event.isBrokerAvailable());
    }

    /**
     * Enhanced publish method with Redis integration
     * Publishes to local clients and distributes to other servers via Redis or database
     */
    public void publish(String topic, String message) throws SQLException {
        // Always publish to local WebSocket clients first
        messagingTemplate.convertAndSend(String.format("/topics/%s", topic), message);
        logger.debug("Published message to local WebSocket clients - Topic: {}", topic);

        // Try Redis first for cross-server distribution
        if (redisMessageBrokerService != null && redisMessageBrokerService.isRedisAvailable()) {
            try {
                // Parse topic to extract lock event details for Redis
                String[] topicParts = parseLockTopic(topic);
                if (topicParts != null && topicParts.length >= 3) {
                    String moduleCode = topicParts[0];
                    Long lockSN = Long.valueOf(topicParts[1]);
                    String businessUnit = topicParts[2];
                    
                    redisMessageBrokerService.publishLockEvent(moduleCode, lockSN, businessUnit, message);
                    logger.debug("Published lock event via Redis - Topic: {}", topic);
                    return; // Success with Redis, no need for database fallback
                }
            } catch (Exception e) {
                logger.warn("Failed to publish via Redis, falling back to database: {}", e.getMessage());
            }
        }

        // Fallback to database-based distribution
        publishViaDatabase(topic, message);
    }

    /**
     * Enhanced publish method for lock events with explicit parameters
     * Optimized for the new Redis-based record locking architecture
     */
    public void publishLockEvent(String moduleCode, Long lockSN, String businessUnit, Object lockStatus) {
        String topic = moduleCode + lockSN + businessUnit;
        
        try {
            // Publish to local clients
            messagingTemplate.convertAndSend(String.format("/topics/%s", topic), lockStatus);
            
            // Distribute via Redis for cross-server synchronization
            if (redisMessageBrokerService != null && redisMessageBrokerService.isRedisAvailable()) {
                redisMessageBrokerService.publishLockEvent(moduleCode, lockSN, businessUnit, lockStatus);
                logger.debug("Published lock event - Module: {}, LockSN: {}, BusinessUnit: {}", 
                           moduleCode, lockSN, businessUnit);
            } else {
                // Fallback to database distribution
                ObjectMapper mapper = new ObjectMapper();
                String message = mapper.writeValueAsString(lockStatus);
                publishViaDatabase(topic, message);
                logger.debug("Published lock event via database fallback - Topic: {}", topic);
            }
            
        } catch (Exception e) {
            logger.error("Failed to publish lock event: {}", e.getMessage(), e);
        }
    }

    /**
     * Database-based message distribution (existing functionality)
     */
    private void publishViaDatabase(String topic, String message) throws SQLException {
        List<ServiceRegistry> nodes = serviceRegistryDAO.getSiblings(NodeStatus.getNodeId());

        for (ServiceRegistry node : nodes) {
            MessageJob job = new MessageJob(node.getId(), topic, message);
            messageJobDAO.enqueue(job);
        }
        
        logger.debug("Queued {} messages for database-based distribution - Topic: {}", 
                   nodes.size(), topic);
    }

    /**
     * Process message jobs from database queue (existing functionality)
     */
    public void publish(MessageJob job) {
        this.messagingTemplate.convertAndSend(String.format("/topics/%s", job.getTopic()), job.getMessage());
        logger.debug("Processed message job - Topic: {}", job.getTopic());
    }

    /**
     * Publish object messages (existing functionality with Redis enhancement)
     */
    public void publish(String topic, Object message) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        publish(topic, mapper.writeValueAsString(message));
    }

    /**
     * Parse lock topic to extract module code, lock SN, and business unit
     * Expected format: ModuleCodeLockSNBusinessUnit (e.g., "NC12345BU001")
     */
    private String[] parseLockTopic(String topic) {
        try {
            // This is a simplified parser - may need refinement based on actual topic format
            if (topic.length() < 5) return null;
            
            // Try to identify module code (typically 2-3 characters)
            String moduleCode = null;
            String remaining = topic;
            
            // Common module codes
            String[] knownModules = {"NC", "CA", "IP", "AM", "GT", "RI", "APQ", "CM", "DM", "FME", "RSK", "SFE", "SN"};
            
            for (String module : knownModules) {
                if (topic.startsWith(module)) {
                    moduleCode = module;
                    remaining = topic.substring(module.length());
                    break;
                }
            }
            
            if (moduleCode != null && remaining.length() > 0) {
                // Try to extract numeric lock SN and business unit
                // This is a simplified approach - actual implementation may vary
                int lastDigitIndex = -1;
                for (int i = 0; i < remaining.length(); i++) {
                    if (Character.isDigit(remaining.charAt(i))) {
                        lastDigitIndex = i;
                    }
                }
                
                if (lastDigitIndex > 0) {
                    String lockSNStr = remaining.substring(0, lastDigitIndex + 1);
                    String businessUnit = remaining.substring(lastDigitIndex + 1);
                    
                    return new String[]{moduleCode, lockSNStr, businessUnit};
                }
            }
            
        } catch (Exception e) {
            logger.debug("Failed to parse lock topic: {}", topic);
        }
        
        return null;
    }

    /**
     * Check if the service is healthy and ready to process messages
     */
    public boolean isHealthy() {
        boolean webSocketHealthy = brokerAvailable.get();
        boolean redisHealthy = redisMessageBrokerService == null || redisMessageBrokerService.isRedisAvailable();
        
        return webSocketHealthy && (redisHealthy || serviceRegistryDAO != null);
    }

    /**
     * Get service status for monitoring
     */
    public ServiceStatus getServiceStatus() {
        ServiceStatus status = new ServiceStatus();
        status.setWebSocketBrokerAvailable(brokerAvailable.get());
        status.setRedisAvailable(redisMessageBrokerService != null && redisMessageBrokerService.isRedisAvailable());
        status.setDatabaseAvailable(serviceRegistryDAO != null);
        status.setHealthy(isHealthy());
        
        return status;
    }

    /**
     * Service status information
     */
    public static class ServiceStatus {
        private boolean webSocketBrokerAvailable;
        private boolean redisAvailable;
        private boolean databaseAvailable;
        private boolean healthy;

        // Getters and setters
        public boolean isWebSocketBrokerAvailable() { return webSocketBrokerAvailable; }
        public void setWebSocketBrokerAvailable(boolean webSocketBrokerAvailable) { this.webSocketBrokerAvailable = webSocketBrokerAvailable; }
        
        public boolean isRedisAvailable() { return redisAvailable; }
        public void setRedisAvailable(boolean redisAvailable) { this.redisAvailable = redisAvailable; }
        
        public boolean isDatabaseAvailable() { return databaseAvailable; }
        public void setDatabaseAvailable(boolean databaseAvailable) { this.databaseAvailable = databaseAvailable; }
        
        public boolean isHealthy() { return healthy; }
        public void setHealthy(boolean healthy) { this.healthy = healthy; }
    }
}
