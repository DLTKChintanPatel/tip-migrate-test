package com.tiptech.tipqaservices.redis.config;

import com.tiptech.tipqaservices.redis.pubsub.LockEventSubscriber;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;

import jakarta.annotation.PostConstruct;
import java.net.InetAddress;
import java.net.UnknownHostException;

/**
 * Configuration for Redis pub/sub messaging for lock synchronization
 */
@Configuration
public class RedisPubSubConfig {

    @Value("${redis.pubsub.lock.channel:lock_record}")
    private String lockRecordChannel;

    @Value("${server.instance.id:}")
    private String configuredInstanceId;

    @Autowired
    private LockEventSubscriber lockEventSubscriber;

    /**
     * Creates a unique server instance identifier
     * @return Server instance ID
     */
    @Bean
    public String serverInstanceId() {
        if (configuredInstanceId != null && !configuredInstanceId.isEmpty()) {
            return configuredInstanceId;
        }
        
        try {
            String hostname = InetAddress.getLocalHost().getHostName();
            long timestamp = System.currentTimeMillis();
            return hostname + "-" + timestamp;
        } catch (UnknownHostException e) {
            // Fallback to simple timestamp-based ID
            return "server-" + System.currentTimeMillis();
        }
    }

    /**
     * Redis message listener container for pub/sub
     * @param connectionFactory Redis connection factory
     * @return Message listener container
     */
    @Bean
    public RedisMessageListenerContainer redisMessageListenerContainer(RedisConnectionFactory connectionFactory) {
        RedisMessageListenerContainer container = new RedisMessageListenerContainer();
        container.setConnectionFactory(connectionFactory);
        
        // Configure the subscriber for lock_record channel
        MessageListenerAdapter listenerAdapter = new MessageListenerAdapter(lockEventSubscriber);
        listenerAdapter.setDefaultListenerMethod("onMessage");
        
        container.addMessageListener(listenerAdapter, new ChannelTopic(lockRecordChannel));
        
        // Configure connection recovery and error handling
        container.setRecoveryInterval(5000L); // 5 seconds
        container.setTaskExecutor(null); // Use default task executor
        
        return container;
    }

    /**
     * Channel topic for lock record events
     * @return ChannelTopic for lock_record
     */
    @Bean
    public ChannelTopic lockRecordTopic() {
        return new ChannelTopic(lockRecordChannel);
    }

    @PostConstruct
    public void logConfiguration() {
        System.out.println("Redis Pub/Sub Configuration:");
        System.out.println("  Lock Record Channel: " + lockRecordChannel);
        System.out.println("  Server Instance ID: " + serverInstanceId());
    }
}