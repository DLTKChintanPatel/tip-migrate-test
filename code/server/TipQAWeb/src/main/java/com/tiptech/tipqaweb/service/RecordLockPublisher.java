package com.tiptech.tipqaweb.service;

import org.springframework.amqp.core.MessageProperties;
import org.springframework.amqp.rabbit.connection.CachingConnectionFactory;
import org.springframework.amqp.rabbit.connection.Connection;
import org.springframework.amqp.rabbit.connection.ConnectionListener;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.atomic.AtomicBoolean;

@Service
public class RecordLockPublisher {
    
    private static final Logger logger = LogManager.getLogger(RecordLockPublisher.class);
    
    private RabbitTemplate publisherTemplate;
    private CachingConnectionFactory publisherConnectionFactory;
    private final AtomicBoolean isPublisherConnected = new AtomicBoolean(false);
    private final AtomicBoolean isReconnecting = new AtomicBoolean(false);

    @Autowired
    private PushNotificationService pushNotificationService;
    
    @Value("${spring.rabbitmq.host:localhost}")
    private String rabbitmqHost;
    
    @Value("${spring.rabbitmq.port:5672}")
    private int rabbitmqPort;
    
    @Value("${spring.rabbitmq.username:guest}")
    private String rabbitmqUsername;
    
    @Value("${spring.rabbitmq.password:guest}")
    private String rabbitmqPassword;
    
    @Value("${rabbitmq.connection.test.enabled:true}")
    private boolean connectionTestEnabled;
    
    @PostConstruct
    public void initializePublisher() {
        createPublisherConnection();
    }
    
    private void createPublisherConnection() {
        try {
            // Clean up existing resources before creating new ones
            cleanupExistingResources();
            
            // Create dedicated connection factory for publishing
            publisherConnectionFactory = new CachingConnectionFactory();
            publisherConnectionFactory.setHost(rabbitmqHost);
            publisherConnectionFactory.setPort(rabbitmqPort);
            publisherConnectionFactory.setUsername(rabbitmqUsername);
            publisherConnectionFactory.setPassword(rabbitmqPassword);
            publisherConnectionFactory.setConnectionNameStrategy(cf -> "record-lock-publisher");
            
            // Configure for optimized connection usage
            publisherConnectionFactory.setChannelCacheSize(10); // channel cache
            publisherConnectionFactory.setCacheMode(CachingConnectionFactory.CacheMode.CHANNEL); // Cache channels, not connections
            publisherConnectionFactory.setPublisherConfirmType(CachingConnectionFactory.ConfirmType.CORRELATED);
            publisherConnectionFactory.setPublisherReturns(true);
            
            // Add connection listener for recovery
            publisherConnectionFactory.addConnectionListener(new ConnectionListener() {
                @Override
                public void onCreate(Connection connection) {
                    logger.info("Record lock publisher connection established");
                    isPublisherConnected.set(true);
                }
                
                @Override
                public void onClose(Connection connection) {
                    logger.warn("Record lock publisher connection lost - attempting recovery");
                    isPublisherConnected.set(false);
                    schedulePublisherReconnectIfNeeded("onClose");
                }
                
                @Override
                public void onShutDown(com.rabbitmq.client.ShutdownSignalException signal) {
                    logger.error("Record lock publisher connection shutdown: {}", signal.getReason());
                    isPublisherConnected.set(false);
                    if (!signal.isInitiatedByApplication()) {
                        schedulePublisherReconnectIfNeeded("onShutDown");
                    } else {
                        logger.info("Publisher connection shutdown initiated by application - not reconnecting");
                    }
                }
            });
            
            // Test connection explicitly to trigger onCreate event (if enabled)
            if (connectionTestEnabled) {
                Connection testConnection = publisherConnectionFactory.createConnection();
                if (testConnection.isOpen()) {
                    logger.info("Record lock publisher connection test successful");
                    testConnection.close(); // Close test connection - factory will manage real connections
                } else {
                    throw new RuntimeException("Publisher connection test failed - connection not open");
                }
            } else {
                logger.info("Connection test disabled - setting publisher as connected");
                isPublisherConnected.set(true);
            }
            
            // Create RabbitTemplate after successful connection test
            publisherTemplate = new RabbitTemplate(publisherConnectionFactory);
            publisherTemplate.setExchange(com.tiptech.tipqaweb.config.RabbitMQConfig.RECORD_LOCK_EXCHANGE);
            publisherTemplate.setRoutingKey(com.tiptech.tipqaweb.config.RabbitMQConfig.RECORD_LOCK_ROUTING_KEY);
            publisherTemplate.setMessageConverter(new Jackson2JsonMessageConverter());
            
            // Enable publisher confirms for reliability
            publisherTemplate.setConfirmCallback((correlationData, ack, cause) -> {
                if (!ack) {
                    logger.error("Record lock message publishing failed: {}", cause);
                }
            });
            
            logger.info("Record lock publisher connection initialized successfully");
            
        } catch (Exception e) {
            logger.error("Failed to initialize record lock publisher connection", e);
            schedulePublisherReconnectIfNeeded("initialization failure");
        }
    }
    
    public void publishLockMessage(String topic, Object lockMessage) {
        if (!isPublisherConnected.get()) {
            logger.warn("Publisher not connected - cannot publish message to rabbitmq: {}", lockMessage);
            try {
                pushNotificationService.publish(topic, lockMessage);
            } catch (Exception e) {
                throw new RuntimeException(e);
            }
            return;
        }
        
        try {
            // Send message with topic in header
            publisherTemplate.convertAndSend(lockMessage, message -> {
                MessageProperties props = message.getMessageProperties();
                props.setHeader("topic", topic);
                return message;
            });
            logger.debug("Published record lock message with topic '{}': {}", topic, lockMessage);
        } catch (Exception e) {
            logger.error("Failed to publish record lock message with topic '{}': {}", topic, lockMessage, e);
        }
    }
    
    public boolean isConnected() {
        return isPublisherConnected.get();
    }
    
    private void cleanupExistingResources() {
        // Clean up existing connection factory
        if (publisherConnectionFactory != null) {
            try {
                publisherConnectionFactory.destroy();
                logger.debug("Destroyed existing publisher connection factory");
            } catch (Exception e) {
                logger.warn("Error destroying existing publisher connection factory", e);
            }
            publisherConnectionFactory = null;
        }
        
        // Clear template reference
        publisherTemplate = null;
    }
    
    private void schedulePublisherReconnectIfNeeded(String trigger) {
        if (!isReconnecting.compareAndSet(false, true)) {
            logger.debug("Reconnection already in progress, ignoring {} trigger", trigger);
            return;
        }
        
        logger.info("Scheduling publisher reconnection triggered by: {}", trigger);
        CompletableFuture.runAsync(() -> {
            try {
                Thread.sleep(5000); // Wait 5 seconds before retry
                logger.info("Attempting to reconnect record lock publisher");
                createPublisherConnection();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                logger.warn("Publisher reconnection interrupted");
            } finally {
                isReconnecting.set(false);
            }
        });
    }
    
    @PreDestroy
    public void cleanup() {
        logger.info("Cleaning up RecordLockPublisher resources");
        cleanupExistingResources();
        isPublisherConnected.set(false);
        isReconnecting.set(false);
    }
}