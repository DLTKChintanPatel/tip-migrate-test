package com.tiptech.tipqaweb.service;

import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.springframework.amqp.core.Message;
import org.springframework.amqp.core.MessageListener;
import org.springframework.amqp.rabbit.connection.CachingConnectionFactory;
import org.springframework.amqp.rabbit.connection.Connection;
import org.springframework.amqp.rabbit.connection.ConnectionListener;
import org.springframework.amqp.rabbit.listener.SimpleMessageListenerContainer;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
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
public class RecordLockConsumer {
    
    private static final Logger logger = LogManager.getLogger(RecordLockConsumer.class);
    
    private SimpleMessageListenerContainer consumerContainer;
    private CachingConnectionFactory consumerConnectionFactory;
    private final AtomicBoolean isConsumerConnected = new AtomicBoolean(false);
    private final AtomicBoolean isReconnecting = new AtomicBoolean(false);
    private final MessageConverter messageConverter = new Jackson2JsonMessageConverter();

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
    public void initializeConsumer() {
        if (pushNotificationService == null) {
            logger.warn("pushNotificationService not available - skipping consumer initialization");
            return;
        }
        createConsumerConnection();
    }
    
    private void createConsumerConnection() {
        try {
            // Clean up existing resources before creating new ones
            cleanupExistingResources();
            
            // Create dedicated connection factory for consuming
            consumerConnectionFactory = new CachingConnectionFactory();
            consumerConnectionFactory.setHost(rabbitmqHost);
            consumerConnectionFactory.setPort(rabbitmqPort);
            consumerConnectionFactory.setUsername(rabbitmqUsername);
            consumerConnectionFactory.setPassword(rabbitmqPassword);
            consumerConnectionFactory.setConnectionNameStrategy(cf -> "record-lock-consumer");
            
            // Configure for optimized connection usage
            consumerConnectionFactory.setChannelCacheSize(5);
            consumerConnectionFactory.setCacheMode(CachingConnectionFactory.CacheMode.CHANNEL); // Cache channels, not connections
            
            // Add connection listener for recovery
            consumerConnectionFactory.addConnectionListener(new ConnectionListener() {
                @Override
                public void onCreate(Connection connection) {
                    logger.info("Record lock consumer connection established");
                    isConsumerConnected.set(true);
                }
                
                @Override
                public void onClose(Connection connection) {
                    logger.warn("Record lock consumer connection lost - attempting recovery");
                    isConsumerConnected.set(false);
                    scheduleConsumerReconnectIfNeeded("onClose");
                }
                
                @Override
                public void onShutDown(com.rabbitmq.client.ShutdownSignalException signal) {
                    logger.error("Record lock consumer connection shutdown: {}", signal.getReason());
                    isConsumerConnected.set(false);
                    if (!signal.isInitiatedByApplication()) {
                        scheduleConsumerReconnectIfNeeded("onShutDown");
                    } else {
                        logger.info("Connection shutdown initiated by application - not reconnecting");
                    }
                }
            });
            
            // Test connection explicitly to trigger onCreate event (if enabled)
            if (connectionTestEnabled) {
                Connection testConnection = consumerConnectionFactory.createConnection();
                if (testConnection.isOpen()) {
                    logger.info("Record lock consumer connection test successful");
                    testConnection.close(); // Close test connection - container will manage real connections
                } else {
                    throw new RuntimeException("Consumer connection test failed - connection not open");
                }
            } else {
                logger.info("Connection test disabled - setting consumer as connected");
                isConsumerConnected.set(true);
            }
            
            // Create message listener container after successful connection test
            createConsumerContainer();
            
            logger.info("Record lock consumer connection initialized successfully");
            
        } catch (Exception e) {
            logger.error("Failed to initialize record lock consumer connection", e);
            scheduleConsumerReconnectIfNeeded("initialization failure");
        }
    }
    
    private void cleanupExistingResources() {
        // Clean up existing container
        if (consumerContainer != null) {
            try {
                if (consumerContainer.isRunning()) {
                    consumerContainer.stop();
                }
                consumerContainer.destroy();
                logger.debug("Destroyed existing consumer container");
            } catch (Exception e) {
                logger.warn("Error destroying existing consumer container", e);
            }
            consumerContainer = null;
        }
        
        // Clean up existing connection factory
        if (consumerConnectionFactory != null) {
            try {
                consumerConnectionFactory.destroy();
                logger.debug("Destroyed existing consumer connection factory");
            } catch (Exception e) {
                logger.warn("Error destroying existing consumer connection factory", e);
            }
            consumerConnectionFactory = null;
        }
    }
    
    private void createConsumerContainer() {
        // Container cleanup is now handled in cleanupExistingResources()
        
        consumerContainer = new SimpleMessageListenerContainer();
        consumerContainer.setConnectionFactory(consumerConnectionFactory);
        consumerContainer.setQueueNames(RecordLockQueueManager.RECORD_LOCK_QUEUE);
        
        // Configure consumer performance - optimized for single queue
        consumerContainer.setConcurrentConsumers(2);  // Start with 1 consumer
        consumerContainer.setMaxConcurrentConsumers(10); // Scale up to max 3 if needed
        consumerContainer.setPrefetchCount(50); // Higher prefetch since fewer consumers
        
        // Set message listener
        consumerContainer.setMessageListener(new MessageListener() {
            @Override
            public void onMessage(Message message) {
                try {
                    RecordLockStatusDTO lockMessage = (RecordLockStatusDTO) messageConverter.fromMessage(message);
                    
                    // Extract routing key from message content
                    String routingKey = lockMessage.getTopic();
                    
                    // Delegate to existing subscriber
                    pushNotificationService.publish(routingKey, lockMessage);
                    
                    logger.debug("Processed record lock message for routing key: {}", routingKey);
                    
                } catch (Exception e) {
                    logger.error("Error processing record lock message", e);
                }
            }
        });
        
        // Start container
        try {
            consumerContainer.start();
            logger.info("Record lock consumer container started successfully");
            
            // Ensure connection status reflects container state
            if (consumerContainer.isRunning()) {
                // Connection was already set to true during connection test
                logger.debug("Consumer container running - connection status confirmed");
            } else {
                logger.warn("Consumer container failed to start properly");
                isConsumerConnected.set(false);
            }
        } catch (Exception e) {
            logger.error("Failed to start record lock consumer container", e);
            isConsumerConnected.set(false);
            throw e;
        }
    }
    
    public boolean isConnected() {
        return isConsumerConnected.get() && consumerContainer != null && consumerContainer.isRunning();
    }
    
    private void scheduleConsumerReconnectIfNeeded(String trigger) {
        if (!isReconnecting.compareAndSet(false, true)) {
            logger.debug("Reconnection already in progress, ignoring {} trigger", trigger);
            return;
        }
        
        logger.info("Scheduling consumer reconnection triggered by: {}", trigger);
        CompletableFuture.runAsync(() -> {
            try {
                Thread.sleep(5000); // Wait 5 seconds before retry
                logger.info("Attempting to reconnect record lock consumer");
                createConsumerConnection();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                logger.warn("Consumer reconnection interrupted");
            } finally {
                isReconnecting.set(false);
            }
        });
    }
    
    @PreDestroy
    public void cleanup() {
        logger.info("Cleaning up RecordLockConsumer resources");
        cleanupExistingResources();
        isConsumerConnected.set(false);
        isReconnecting.set(false);
    }
}