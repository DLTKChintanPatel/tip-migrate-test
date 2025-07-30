// LINT_TAG REDIS_TOPIC_MANAGER_FOR_WEBSOCKET_MESSAGING
package com.tiptech.tipqaweb.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.TimeUnit;

@Service
public class RedisTopicManager {

    private static final Logger logger = LoggerFactory.getLogger(RedisTopicManager.class);
    
    private static final String TOPIC_REGISTRY_KEY = "websocket:topics:registry";
    private static final String TOPIC_SUBSCRIBERS_PREFIX = "websocket:topic:subscribers:";
    private static final String TOPIC_METADATA_PREFIX = "websocket:topic:metadata:";
    private static final String USER_SUBSCRIPTIONS_PREFIX = "websocket:user:subscriptions:";
    private static final long TOPIC_EXPIRY_SECONDS = 3600; // 1 hour

    private final RedisTemplate<String, Object> redisTemplate;
    private final RedisTemplate<String, String> stringRedisTemplate;

    @Autowired
    public RedisTopicManager(
            RedisTemplate<String, Object> redisTemplate,
            RedisTemplate<String, String> stringRedisTemplate) {
        this.redisTemplate = redisTemplate;
        this.stringRedisTemplate = stringRedisTemplate;
    }

    public void createTopic(String topicName, String description, String createdBy) {
        try {
            TopicMetadata metadata = new TopicMetadata(topicName, description, createdBy);
            
            // Add to topic registry
            redisTemplate.opsForSet().add(TOPIC_REGISTRY_KEY, topicName);
            
            // Store topic metadata
            String metadataKey = TOPIC_METADATA_PREFIX + topicName;
            redisTemplate.opsForValue().set(metadataKey, metadata, TOPIC_EXPIRY_SECONDS, TimeUnit.SECONDS);
            
            // Initialize empty subscriber set
            String subscribersKey = TOPIC_SUBSCRIBERS_PREFIX + topicName;
            redisTemplate.expire(subscribersKey, TOPIC_EXPIRY_SECONDS, TimeUnit.SECONDS);
            
            logger.info("Created topic '{}' by user '{}'", topicName, createdBy);
            
        } catch (Exception e) {
            logger.error("Error creating topic '{}': {}", topicName, e.getMessage(), e);
        }
    }

    public void deleteTopic(String topicName, String deletedBy) {
        try {
            // Remove from topic registry
            redisTemplate.opsForSet().remove(TOPIC_REGISTRY_KEY, topicName);
            
            // Get all subscribers before deletion
            Set<String> subscribers = getTopicSubscribers(topicName);
            
            // Remove topic from all user subscriptions
            for (String subscriber : subscribers) {
                unsubscribeUserFromTopic(subscriber, topicName);
            }
            
            // Delete topic metadata and subscribers
            String metadataKey = TOPIC_METADATA_PREFIX + topicName;
            String subscribersKey = TOPIC_SUBSCRIBERS_PREFIX + topicName;
            
            redisTemplate.delete(metadataKey);
            redisTemplate.delete(subscribersKey);
            
            logger.info("Deleted topic '{}' by user '{}' (had {} subscribers)", 
                topicName, deletedBy, subscribers.size());
                
        } catch (Exception e) {
            logger.error("Error deleting topic '{}': {}", topicName, e.getMessage(), e);
        }
    }

    public void subscribeToTopic(String topicName, String userId, String sessionId) {
        try {
            // Add user to topic subscribers
            String subscribersKey = TOPIC_SUBSCRIBERS_PREFIX + topicName;
            String subscriberInfo = String.format("%s:%s", userId, sessionId);
            
            redisTemplate.opsForSet().add(subscribersKey, subscriberInfo);
            redisTemplate.expire(subscribersKey, TOPIC_EXPIRY_SECONDS, TimeUnit.SECONDS);
            
            // Add topic to user subscriptions
            String userSubscriptionsKey = USER_SUBSCRIPTIONS_PREFIX + userId;
            redisTemplate.opsForSet().add(userSubscriptionsKey, topicName);
            redisTemplate.expire(userSubscriptionsKey, TOPIC_EXPIRY_SECONDS, TimeUnit.SECONDS);
            
            // Update topic metadata
            updateTopicActivity(topicName);
            
            logger.debug("User '{}' (session {}) subscribed to topic '{}'", userId, sessionId, topicName);
            
        } catch (Exception e) {
            logger.error("Error subscribing user '{}' to topic '{}': {}", userId, topicName, e.getMessage(), e);
        }
    }

    public void unsubscribeFromTopic(String topicName, String userId, String sessionId) {
        try {
            // Remove user from topic subscribers
            String subscribersKey = TOPIC_SUBSCRIBERS_PREFIX + topicName;
            String subscriberInfo = String.format("%s:%s", userId, sessionId);
            
            redisTemplate.opsForSet().remove(subscribersKey, subscriberInfo);
            
            // Remove topic from user subscriptions
            unsubscribeUserFromTopic(userId, topicName);
            
            logger.debug("User '{}' (session {}) unsubscribed from topic '{}'", userId, sessionId, topicName);
            
        } catch (Exception e) {
            logger.error("Error unsubscribing user '{}' from topic '{}': {}", userId, topicName, e.getMessage(), e);
        }
    }

    public void unsubscribeUserFromAllTopics(String userId) {
        try {
            Set<String> userTopics = getUserSubscriptions(userId);
            
            for (String topicName : userTopics) {
                // Remove user from each topic's subscriber list
                String subscribersKey = TOPIC_SUBSCRIBERS_PREFIX + topicName;
                Set<Object> subscribers = redisTemplate.opsForSet().members(subscribersKey);
                
                if (subscribers != null) {
                    for (Object subscriber : subscribers) {
                        String subscriberInfo = subscriber.toString();
                        if (subscriberInfo.startsWith(userId + ":")) {
                            redisTemplate.opsForSet().remove(subscribersKey, subscriberInfo);
                        }
                    }
                }
            }
            
            // Clear user subscriptions
            String userSubscriptionsKey = USER_SUBSCRIPTIONS_PREFIX + userId;
            redisTemplate.delete(userSubscriptionsKey);
            
            logger.info("Unsubscribed user '{}' from all {} topics", userId, userTopics.size());
            
        } catch (Exception e) {
            logger.error("Error unsubscribing user '{}' from all topics: {}", userId, e.getMessage(), e);
        }
    }

    public Set<String> getAllTopics() {
        try {
            Set<Object> topics = redisTemplate.opsForSet().members(TOPIC_REGISTRY_KEY);
            Set<String> topicNames = new HashSet<>();
            
            if (topics != null) {
                for (Object topic : topics) {
                    topicNames.add(topic.toString());
                }
            }
            
            return topicNames;
            
        } catch (Exception e) {
            logger.error("Error retrieving all topics: {}", e.getMessage(), e);
            return new HashSet<>();
        }
    }

    public Set<String> getTopicSubscribers(String topicName) {
        try {
            String subscribersKey = TOPIC_SUBSCRIBERS_PREFIX + topicName;
            Set<Object> subscribers = redisTemplate.opsForSet().members(subscribersKey);
            Set<String> subscriberList = new HashSet<>();
            
            if (subscribers != null) {
                for (Object subscriber : subscribers) {
                    subscriberList.add(subscriber.toString());
                }
            }
            
            return subscriberList;
            
        } catch (Exception e) {
            logger.error("Error retrieving subscribers for topic '{}': {}", topicName, e.getMessage(), e);
            return new HashSet<>();
        }
    }

    public Set<String> getUserSubscriptions(String userId) {
        try {
            String userSubscriptionsKey = USER_SUBSCRIPTIONS_PREFIX + userId;
            Set<Object> subscriptions = redisTemplate.opsForSet().members(userSubscriptionsKey);
            Set<String> topicNames = new HashSet<>();
            
            if (subscriptions != null) {
                for (Object subscription : subscriptions) {
                    topicNames.add(subscription.toString());
                }
            }
            
            return topicNames;
            
        } catch (Exception e) {
            logger.error("Error retrieving subscriptions for user '{}': {}", userId, e.getMessage(), e);
            return new HashSet<>();
        }
    }

    public TopicMetadata getTopicMetadata(String topicName) {
        try {
            String metadataKey = TOPIC_METADATA_PREFIX + topicName;
            return (TopicMetadata) redisTemplate.opsForValue().get(metadataKey);
            
        } catch (Exception e) {
            logger.error("Error retrieving metadata for topic '{}': {}", topicName, e.getMessage(), e);
            return null;
        }
    }

    public int getTopicSubscriberCount(String topicName) {
        try {
            String subscribersKey = TOPIC_SUBSCRIBERS_PREFIX + topicName;
            Long count = redisTemplate.opsForSet().size(subscribersKey);
            return count != null ? count.intValue() : 0;
            
        } catch (Exception e) {
            logger.error("Error getting subscriber count for topic '{}': {}", topicName, e.getMessage(), e);
            return 0;
        }
    }

    public boolean topicExists(String topicName) {
        try {
            return redisTemplate.opsForSet().isMember(TOPIC_REGISTRY_KEY, topicName);
        } catch (Exception e) {
            logger.error("Error checking existence of topic '{}': {}", topicName, e.getMessage(), e);
            return false;
        }
    }

    public List<TopicInfo> getTopicsWithSubscriberCounts() {
        try {
            Set<String> topics = getAllTopics();
            List<TopicInfo> topicInfoList = new ArrayList<>();
            
            for (String topicName : topics) {
                TopicMetadata metadata = getTopicMetadata(topicName);
                int subscriberCount = getTopicSubscriberCount(topicName);
                
                if (metadata != null) {
                    topicInfoList.add(new TopicInfo(topicName, metadata, subscriberCount));
                }
            }
            
            // Sort by subscriber count descending
            topicInfoList.sort((a, b) -> Integer.compare(b.getSubscriberCount(), a.getSubscriberCount()));
            
            return topicInfoList;
            
        } catch (Exception e) {
            logger.error("Error retrieving topics with subscriber counts: {}", e.getMessage(), e);
            return new ArrayList<>();
        }
    }

    private void unsubscribeUserFromTopic(String userId, String topicName) {
        try {
            String userSubscriptionsKey = USER_SUBSCRIPTIONS_PREFIX + userId;
            redisTemplate.opsForSet().remove(userSubscriptionsKey, topicName);
        } catch (Exception e) {
            logger.error("Error removing topic '{}' from user '{}' subscriptions: {}", topicName, userId, e.getMessage(), e);
        }
    }

    private void updateTopicActivity(String topicName) {
        try {
            String metadataKey = TOPIC_METADATA_PREFIX + topicName;
            TopicMetadata metadata = (TopicMetadata) redisTemplate.opsForValue().get(metadataKey);
            
            if (metadata != null) {
                metadata.setLastActivity(new Date());
                redisTemplate.opsForValue().set(metadataKey, metadata, TOPIC_EXPIRY_SECONDS, TimeUnit.SECONDS);
            }
        } catch (Exception e) {
            logger.error("Error updating activity for topic '{}': {}", topicName, e.getMessage(), e);
        }
    }

    // Inner classes
    public static class TopicMetadata {
        private String name;
        private String description;
        private String createdBy;
        private Date createdAt;
        private Date lastActivity;

        public TopicMetadata() {
        }

        public TopicMetadata(String name, String description, String createdBy) {
            this.name = name;
            this.description = description;
            this.createdBy = createdBy;
            this.createdAt = new Date();
            this.lastActivity = new Date();
        }

        // Getters and setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        
        public String getCreatedBy() { return createdBy; }
        public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
        
        public Date getCreatedAt() { return createdAt; }
        public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }
        
        public Date getLastActivity() { return lastActivity; }
        public void setLastActivity(Date lastActivity) { this.lastActivity = lastActivity; }
    }

    public static class TopicInfo {
        private String name;
        private TopicMetadata metadata;
        private int subscriberCount;

        public TopicInfo() {
        }

        public TopicInfo(String name, TopicMetadata metadata, int subscriberCount) {
            this.name = name;
            this.metadata = metadata;
            this.subscriberCount = subscriberCount;
        }

        // Getters and setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public TopicMetadata getMetadata() { return metadata; }
        public void setMetadata(TopicMetadata metadata) { this.metadata = metadata; }
        
        public int getSubscriberCount() { return subscriberCount; }
        public void setSubscriberCount(int subscriberCount) { this.subscriberCount = subscriberCount; }
    }
}