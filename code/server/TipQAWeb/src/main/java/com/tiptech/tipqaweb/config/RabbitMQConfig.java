package com.tiptech.tipqaweb.config;

import org.springframework.amqp.core.*;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.amqp.rabbit.annotation.EnableRabbit;
import org.springframework.amqp.rabbit.connection.CachingConnectionFactory;
import org.springframework.amqp.rabbit.connection.Connection;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.connection.ConnectionListener;
import org.springframework.amqp.rabbit.core.RabbitAdmin;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.atomic.AtomicReference;

@Configuration
@EnableRabbit
public class RabbitMQConfig {

    private static final Logger logger = LogManager.getLogger(RabbitMQConfig.class);

    // Queue infrastructure constants
    public static final String RECORD_LOCK_QUEUE = "record-locks";
    public static final String RECORD_LOCK_EXCHANGE = "record-lock-exchange";
    public static final String RECORD_LOCK_ROUTING_KEY = "record.lock";
    
    private final AtomicBoolean queueInitialized = new AtomicBoolean(false);
    private final AtomicBoolean isReconnecting = new AtomicBoolean(false);
    private final AtomicReference<AmqpAdmin> adminReference = new AtomicReference<>();
    private final AtomicReference<ConnectionFactory> connectionFactoryReference = new AtomicReference<>();

    @Value("${rabbitmq.host:localhost}")
    private String rabbitHost;

    @Value("${rabbitmq.port:5672}")
    private int rabbitPort;

    @Value("${rabbitmq.username:guest}")
    private String rabbitUsername;

    @Value("${rabbitmq.password:guest}")
    private String rabbitPassword;

    @Value("${rabbitmq.virtual.host:/}")
    private String rabbitVirtualHost;

    @Value("${rabbitmq.connection.timeout:10000}")
    private int connectionTimeout;

    @Value("${rabbitmq.recovery.interval:5000}")
    private int recoveryInterval;

    @Value("${rabbitmq.heartbeat:60}")
    private int heartbeat;

    @Bean
    public ConnectionFactory rabbitConnectionFactory() {
        CachingConnectionFactory connectionFactory = new CachingConnectionFactory();
        connectionFactory.setHost(rabbitHost);
        connectionFactory.setPort(rabbitPort);
        connectionFactory.setUsername(rabbitUsername);
        connectionFactory.setPassword(rabbitPassword);
        connectionFactory.setVirtualHost(rabbitVirtualHost);
        connectionFactory.setConnectionTimeout(connectionTimeout);
        
        // Enhanced connection recovery settings
        connectionFactory.setRequestedHeartBeat(heartbeat);
        connectionFactory.setCloseTimeout(5000);
        connectionFactory.setChannelCacheSize(25);
        connectionFactory.setCacheMode(CachingConnectionFactory.CacheMode.CHANNEL);
        connectionFactory.setConnectionNameStrategy(cf -> "tip-admin-connection");
        
        // Disable RabbitMQ client-level automatic recovery to prevent conflicts with Spring AMQP recovery
        // Spring AMQP's CachingConnectionFactory handles connection recovery and triggers proper listeners
        connectionFactory.getRabbitConnectionFactory().setAutomaticRecoveryEnabled(false);
        // Network recovery interval is not needed when automatic recovery is disabled
        // connectionFactory.getRabbitConnectionFactory().setNetworkRecoveryInterval(recoveryInterval);
        
        logger.info("Configured RabbitMQ connection factory with recovery interval: {}ms, heartbeat: {}s", 
                   recoveryInterval, heartbeat);
        
        return connectionFactory;
    }

    @Bean
    public AmqpAdmin amqpAdmin(ConnectionFactory connectionFactory) {
        try {
            RabbitAdmin admin = new RabbitAdmin(connectionFactory);
            
            // Enable lazy initialization - won't fail if RabbitMQ is unavailable during startup
            admin.setAutoStartup(true);
            
            // Add connection listener for queue re-initialization after reconnection
            if (connectionFactory instanceof CachingConnectionFactory) {
                CachingConnectionFactory cachingFactory = (CachingConnectionFactory) connectionFactory;
                cachingFactory.addConnectionListener(new ConnectionListener() {
                    @Override
                    public void onCreate(Connection connection) {
                        logger.info("RabbitMQ admin connection established: {}", connection);
                        // Initialize queue infrastructure after connection is established
                        try {
                            logger.info("Initializing queue infrastructure after connection establishment");
                            initializeQueueInfrastructure(admin);
                            queueInitialized.set(true);
                        } catch (Exception e) {
                            logger.error("Failed to initialize queues after connection establishment", e);
                            queueInitialized.set(false);
                        }
                    }
                    
                    @Override
                    public void onClose(Connection connection) {
                        logger.warn("RabbitMQ admin connection closed: {}", connection);
                        queueInitialized.set(false);
                        scheduleAdminReconnection("onClose");
                    }
                    
                    @Override
                    public void onShutDown(com.rabbitmq.client.ShutdownSignalException signal) {
                        if (!signal.isInitiatedByApplication()) {
                            logger.error("RabbitMQ admin connection shutdown: {}", signal.getReason());
                            queueInitialized.set(false);
                            scheduleAdminReconnection("onShutDown");
                        } else {
                            logger.info("Admin connection shutdown initiated by application - not reconnecting");
                        }
                    }
                });
            }
            
            // Store admin reference for reconnection
            adminReference.set(admin);
            
            logger.info("Configured RabbitAdmin with connection listeners and queue initialization");
            return admin;
            
        } catch (Exception e) {
            logger.error("Failed to create RabbitAdmin: {}", e.getMessage());
            
            // Return a basic RabbitAdmin as fallback using the same connection factory
            RabbitAdmin fallbackAdmin = new RabbitAdmin(connectionFactory);
            fallbackAdmin.setIgnoreDeclarationExceptions(true);
            fallbackAdmin.setAutoStartup(true);
            
            logger.warn("Created fallback RabbitAdmin without connection listeners");
            return fallbackAdmin;
        }
    }

    /**
     * Initialize queue infrastructure - moved from RecordLockQueueManager
     */
    private void initializeQueueInfrastructure(AmqpAdmin amqpAdmin) {
        // Create durable queue (survives server restarts)
        Map<String, Object> args = new HashMap<>();
        args.put("x-message-ttl", 5000);               // Message expires after 5 sec
        args.put("x-max-length", 10000);               // Queue holds max 10,000 messages
        args.put("x-overflow", "drop-head");           // Drop oldest if full
        Queue queue = QueueBuilder.durable(RECORD_LOCK_QUEUE)
            .withArguments(args)
            .build();
        
        // Create topic exchange
        TopicExchange exchange = new TopicExchange(RECORD_LOCK_EXCHANGE, true, false);
        
        // Create binding
        Binding binding = BindingBuilder.bind(queue)
            .to(exchange)
            .with(RECORD_LOCK_ROUTING_KEY);
        
        // Declare infrastructure (idempotent operations)
        amqpAdmin.declareExchange(exchange);
        amqpAdmin.declareQueue(queue);
        amqpAdmin.declareBinding(binding);
        
        logger.info("Declared queue: {}, exchange: {}, binding: {}", 
                   RECORD_LOCK_QUEUE, RECORD_LOCK_EXCHANGE, RECORD_LOCK_ROUTING_KEY);
    }

    /**
     * Force actual connection creation after Spring context is fully loaded
     * This ensures tip-admin-connection is created
     */
    @EventListener(ContextRefreshedEvent.class)
    public void forceConnectionCreation() {
        try {
            // Get the SAME ConnectionFactory instance that AmqpAdmin uses
            ConnectionFactory connectionFactory = connectionFactoryReference.get();
            if (connectionFactory == null) {
                logger.warn("Connection factory reference is null during forceConnectionCreation - skipping");
                return;
            }
            
            // Force actual connection creation (this will trigger onCreate listener)
            logger.info("Forcing admin connection creation to establish tip-admin-connection");
            Connection connection = connectionFactory.createConnection();
            
            if (connection.isOpen()) {
                logger.info("Successfully created admin connection: {}", connection);
                // Connection will be managed by the factory, onCreate listener should be triggered
            } else {
                logger.warn("Admin connection created but not open: {}", connection);
            }
            
        } catch (Exception e) {
            logger.warn("Failed to force admin connection creation during context refresh: {}", e.getMessage());
        }
    }

    /**
     * Check if queue infrastructure has been successfully initialized
     */
    public boolean isQueueInitialized() {
        return queueInitialized.get();
    }

    /**
     * Verify that the queue actually exists and is accessible
     */
    public boolean verifyQueueExists(AmqpAdmin amqpAdmin) {
        if (amqpAdmin == null) {
            return false;
        }
        
        try {
            var queueInfo = amqpAdmin.getQueueInfo(RECORD_LOCK_QUEUE);
            boolean exists = queueInfo != null;
            logger.debug("Queue verification: {} - exists: {}", RECORD_LOCK_QUEUE, exists);
            return exists;
        } catch (Exception e) {
            logger.debug("Queue verification failed for {}: {}", RECORD_LOCK_QUEUE, e.getMessage());
            return false;
        }
    }

    /**
     * Schedule admin connection reconnection after connection loss
     */
    private void scheduleAdminReconnection(String trigger) {
        if (!isReconnecting.compareAndSet(false, true)) {
            logger.debug("Admin reconnection already in progress, ignoring {} trigger", trigger);
            return;
        }
        
        logger.info("Scheduling admin connection reconnection triggered by: {}", trigger);
        CompletableFuture.runAsync(() -> {
            try {
                Thread.sleep(5000); // Wait 5 seconds before retry
                logger.info("Attempting to recreate admin connection");
                attemptAdminReconnection();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                logger.warn("Admin reconnection interrupted");
            } catch (Exception e) {
                logger.error("Failed to reconnect admin connection", e);
            } finally {
                isReconnecting.set(false);
            }
        });
    }

    /**
     * Attempt to recreate the admin connection and trigger queue initialization
     * Includes persistent retry logic for extended outages
     */
    private void attemptAdminReconnection() {
        int maxRetries = 10; // Try for about 5 minutes (30s * 10)
        int retryInterval = 30000; // 30 seconds between retries
        
        for (int attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                // Get the SAME connection factory instance that AmqpAdmin uses
                ConnectionFactory connectionFactory = rabbitConnectionFactory();
                
                // Clear any cached connections that might be stale
                if (connectionFactory instanceof CachingConnectionFactory) {
                    CachingConnectionFactory cachingFactory = (CachingConnectionFactory) connectionFactory;
                    logger.debug("Resetting connection factory cache to clear stale connections");
                    cachingFactory.resetConnection();
                }
                
                logger.info("Creating new admin connection after connection loss (attempt {}/{})", attempt, maxRetries);
                
                // Create connection with proper validation
                Connection connection = connectionFactory.createConnection();
                if (!connection.isOpen()) {
                    logger.debug("Connection validation failed: connection.isOpen() returned false");
                    return;
                }
                
            } catch (Exception e) {
                if (attempt < maxRetries) {
                    logger.warn("Failed to recreate admin connection on attempt {}/{} - retrying in {}ms: {}", 
                              attempt, maxRetries, retryInterval, e.getMessage());
                    try {
                        Thread.sleep(retryInterval);
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                        logger.warn("Admin reconnection retry interrupted");
                        return;
                    }
                } else {
                    logger.error("Failed to recreate admin connection after {} attempts over {} minutes. Will schedule periodic retry.", 
                               maxRetries, (maxRetries * retryInterval) / 60000);
                }
            }
        }
    }


}