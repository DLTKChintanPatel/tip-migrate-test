package com.tiptech.tipqaweb.websocket;

import com.tiptech.tipqaweb.service.RedisHealthCheckService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.ApplicationListener;
import org.springframework.context.event.EventListener;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionSubscribeEvent;
import org.springframework.web.socket.messaging.SessionUnsubscribeEvent;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import com.tiptech.tipqaweb.service.LockNotificationSubscriber;

import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Component
public class DynamicRedisSubscriptionListener  implements ApplicationListener<SessionSubscribeEvent> {

    private static final Logger logger = LogManager.getLogger(DynamicRedisSubscriptionListener.class);

    @Autowired(required = false)
    private RedisMessageListenerContainer redisMessageListenerContainer;

    @Autowired(required = false)
    private LockNotificationSubscriber lockNotificationSubscriber;

    @Autowired
    private RedisHealthCheckService redisHealthCheckService;

    @Value("${redis.enabled:true}")
    private boolean redisEnabled;

    private final Set<String> subscribedChannels = ConcurrentHashMap.newKeySet();
    private final Map<String, AtomicInteger> channelSubscriptionCount = new ConcurrentHashMap<>();
    private final Map<String, String> sessionChannelMap = new ConcurrentHashMap<>();

    @Override
    public void onApplicationEvent(SessionSubscribeEvent event) {
        StompHeaderAccessor sha = StompHeaderAccessor.wrap(event.getMessage());
        String destination = sha.getDestination(); // e.g., /topics/record-lock-channel
        String sessionId = sha.getSessionId();
        
        logger.debug("WebSocket subscription request: {} for session: {}", destination, sessionId);
        
        if (destination != null && destination.startsWith("/topics/")) {
            String redisChannel = destination.replace("/topics/", "");
            
            // Track session to channel mapping (needed for cleanup regardless of Redis)
            sessionChannelMap.put(sessionId, redisChannel);
            
            if (redisEnabled && redisMessageListenerContainer != null && lockNotificationSubscriber != null && redisHealthCheckService.isRedisAvailable()) {
                // Redis is enabled and healthy - use Redis pub/sub
                channelSubscriptionCount.computeIfAbsent(redisChannel, k -> new AtomicInteger(0)).incrementAndGet();
                
                if (subscribedChannels.add(redisChannel)) { // ensure we only subscribe once
                    redisMessageListenerContainer.addMessageListener(lockNotificationSubscriber, new ChannelTopic(redisChannel));
                    logger.debug("Subscribed to Redis channel: {}", redisChannel);
                }
            } else {
                // Redis is disabled or unhealthy - WebSocket subscriptions are handled directly by Spring WebSocket
                String reason = !redisEnabled ? "disabled" : 
                              redisMessageListenerContainer == null ? "container not available" :
                              lockNotificationSubscriber == null ? "subscriber not available" : "unhealthy";
                logger.debug("Redis is {} - WebSocket subscription handled directly for: {}", reason, destination);
            }
        }
    }

    @EventListener
    public void handleUnsubscribeEvent(SessionUnsubscribeEvent event) {
        StompHeaderAccessor sha = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = sha.getSessionId();
        
        logger.debug("WebSocket session unsubscribed: {}", sessionId);
        
        // Get the channel this session was subscribed to
        String redisChannel = sessionChannelMap.remove(sessionId);
        if (redisChannel != null) {
            if (redisEnabled && redisMessageListenerContainer != null && lockNotificationSubscriber != null) {
                // Redis is enabled - handle Redis unsubscription (regardless of current health status)
                AtomicInteger count = channelSubscriptionCount.get(redisChannel);
                if (count != null) {
                    int remainingCount = count.decrementAndGet();
                    logger.debug("Remaining Redis subscribers for channel {}: {}", redisChannel, remainingCount);
                    
                    // If no more subscribers, unsubscribe from Redis
                    if (remainingCount <= 0) {
                        channelSubscriptionCount.remove(redisChannel);
                        subscribedChannels.remove(redisChannel);
                        redisMessageListenerContainer.removeMessageListener(lockNotificationSubscriber, new ChannelTopic(redisChannel));
                        logger.debug("Unsubscribed from Redis channel: {}", redisChannel);
                    }
                }
            } else {
                // Redis is disabled - WebSocket unsubscription handled automatically by Spring WebSocket
                logger.debug("Redis disabled - WebSocket unsubscription handled directly for channel: {}", redisChannel);
            }
        }
    }
}