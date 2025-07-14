package com.tiptech.tipqaweb.websocket;

import org.springframework.beans.factory.annotation.Autowired;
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

import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Component
public class DynamicRedisSubscriptionListener  implements ApplicationListener<SessionSubscribeEvent> {

    private static final Logger logger = LogManager.getLogger(DynamicRedisSubscriptionListener.class);

    @Autowired
    private RedisMessageListenerContainer redisMessageListenerContainer;

    @Autowired
    private LockNotificationSubscriber lockNotificationSubscriber;

    private final Set<String> subscribedChannels = ConcurrentHashMap.newKeySet();

    @Override
    public void onApplicationEvent(SessionSubscribeEvent event) {
        StompHeaderAccessor sha = StompHeaderAccessor.wrap(event.getMessage());
        String destination = sha.getDestination(); // e.g., /topics/record-lock-channel
        System.out.println("Request to Subscribe Redis channel: " + destination);
        if (destination != null && destination.startsWith("/topics/")) {
            String redisChannel = destination.replace("/topics/", "");

            if (subscribedChannels.add(redisChannel)) { // ensure we only subscribe once
                redisMessageListenerContainer.addMessageListener(lockNotificationSubscriber, new ChannelTopic(redisChannel));
                System.out.println("Subscribed to Redis channel: " + redisChannel);
            }
        }
    }
}