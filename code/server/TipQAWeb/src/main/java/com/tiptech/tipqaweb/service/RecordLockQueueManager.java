package com.tiptech.tipqaweb.service;

import org.springframework.amqp.core.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import javax.annotation.PostConstruct;
import java.util.HashMap;
import java.util.Map;

@Component
public class RecordLockQueueManager {
    
    private static final Logger logger = LogManager.getLogger(RecordLockQueueManager.class);
    
    public static final String RECORD_LOCK_QUEUE = "record-locks";
    public static final String RECORD_LOCK_EXCHANGE = "record-lock-exchange";
    public static final String RECORD_LOCK_ROUTING_KEY = "record.lock";
    
    @Autowired
    private AmqpAdmin amqpAdmin;
    
    @PostConstruct
    public void initializeQueue() {
        if (amqpAdmin == null) {
            logger.warn("AmqpAdmin not available - skipping queue initialization");
            return;
        }
        
        try {
            // Create durable queue (survives server restarts)
            Map<String, Object> args = new HashMap<>();
            args.put("x-message-ttl", 5000);               // Message expires after 5 sec
            args.put("x-max-length", 10000);               // Queue holds max 10,000 messages
            args.put("x-overflow", "drop-head");           // Drop oldest if full
            Queue queue = QueueBuilder.durable(RECORD_LOCK_QUEUE)
                .withArguments(args)
                .build();
            
            // Create topic exchange
            TopicExchange exchange = new TopicExchange(RECORD_LOCK_EXCHANGE);
            
            // Create binding
            Binding binding = BindingBuilder.bind(queue)
                .to(exchange)
                .with(RECORD_LOCK_ROUTING_KEY);
            
            // Declare infrastructure
            amqpAdmin.declareExchange(exchange);
            amqpAdmin.declareQueue(queue);
            amqpAdmin.declareBinding(binding);
            
            logger.info("Successfully initialized record lock queue infrastructure");
            
        } catch (Exception e) {
            logger.error("Failed to initialize record lock queue", e);
            throw new RuntimeException("Queue initialization failed", e);
        }
    }
}