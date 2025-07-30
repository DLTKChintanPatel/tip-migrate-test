// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
/*
 * Redis Pub/Sub Configuration for Lock Record Synchronization
 * Configures message listeners and handlers for the lock_record channel
 */
package com.tiptech.tipqaweb.config;

import com.tiptech.tipqaweb.service.LockRecordMessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;

@Configuration
public class RedisPubSubConfig {

    public static final String LOCK_RECORD_CHANNEL = "lock_record";

    @Autowired
    private LockRecordMessageService lockRecordMessageService;

    @Bean
    public ChannelTopic lockRecordTopic() {
        return new ChannelTopic(LOCK_RECORD_CHANNEL);
    }

    @Bean
    public MessageListenerAdapter lockRecordMessageListener() {
        return new MessageListenerAdapter(lockRecordMessageService, "handleLockRecordMessage");
    }

    @Bean
    public RedisMessageListenerContainer redisMessageListenerContainer(
            RedisConnectionFactory connectionFactory,
            MessageListenerAdapter lockRecordMessageListener,
            ChannelTopic lockRecordTopic) {
        
        RedisMessageListenerContainer container = new RedisMessageListenerContainer();
        container.setConnectionFactory(connectionFactory);
        
        // Add the lock record message listener to the lock_record channel
        container.addMessageListener(lockRecordMessageListener, lockRecordTopic);
        
        // Configure error handling
        container.setErrorHandler(throwable -> {
            System.err.println("Redis message listener error: " + throwable.getMessage());
            throwable.printStackTrace();
        });
        
        return container;
    }
}