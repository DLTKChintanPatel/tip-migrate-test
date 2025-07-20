package com.tiptech.tipqaweb.service;

import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import javax.annotation.PostConstruct;
import java.util.concurrent.atomic.AtomicBoolean;

@Service
public class RabbitMQHealthCheckService {

    private static final Logger logger = LogManager.getLogger(RabbitMQHealthCheckService.class);
    
    @Autowired(required = false)
    private ConnectionFactory rabbitConnectionFactory;


    @Value("${rabbitmq.healthcheck.interval:30000}")
    private long healthCheckInterval;

    @Value("${rabbitmq.healthcheck.timeout:5000}")
    private long healthCheckTimeout;

    private final AtomicBoolean rabbitAvailable = new AtomicBoolean(false);
    private final AtomicBoolean initialized = new AtomicBoolean(false);

    @PostConstruct
    public void init() {
        if (rabbitConnectionFactory == null) {
            logger.info("RabbitMQ health check disabled - ConnectionFactory not available");
            initialized.set(true);
            return;
        }
        
        logger.info("RabbitMQ health check service initialized with interval: {}ms", healthCheckInterval);
        // Perform initial health check
        checkRabbitMQHealth();
        initialized.set(true);
    }

    @Scheduled(fixedDelayString = "${rabbitmq.healthcheck.interval:30000}")
    public void scheduledHealthCheck() {
        if (rabbitConnectionFactory == null) {
            return;
        }
        checkRabbitMQHealth();
    }

    private void checkRabbitMQHealth() {
        try {
            // Check RabbitMQ connectivity by creating and closing a connection
            var connection = rabbitConnectionFactory.createConnection();
            boolean isHealthy = connection.isOpen();
            connection.close();
            
            boolean previousState = rabbitAvailable.get();
            rabbitAvailable.set(isHealthy);
            
            if (isHealthy && !previousState) {
                logger.info("RabbitMQ connection restored - health check passed");
            } else if (!isHealthy && previousState) {
                logger.warn("RabbitMQ connection lost - health check failed");
            } else if (isHealthy) {
                logger.debug("RabbitMQ health check passed");
            } else {
                logger.warn("RabbitMQ health check failed - connection not open");
            }
            
        } catch (Exception e) {
            boolean previousState = rabbitAvailable.get();
            rabbitAvailable.set(false);
            
            if (previousState) {
                logger.error("RabbitMQ connection lost - health check failed", e);
            } else {
                logger.debug("RabbitMQ still unavailable - health check failed: {}", e.getMessage());
            }
        }
    }

    public boolean isRabbitMQAvailable() {
        if (rabbitConnectionFactory == null) {
            return false;
        }
        return rabbitAvailable.get();
    }

    public boolean isRabbitMQEnabled() {
        return rabbitConnectionFactory != null;
    }

    public boolean isInitialized() {
        return initialized.get();
    }

    public void forceHealthCheck() {
        if (rabbitConnectionFactory != null) {
            logger.info("Forcing RabbitMQ health check");
            checkRabbitMQHealth();
        }
    }

    public String getHealthStatus() {
        if (rabbitConnectionFactory == null) {
            return "NOT_CONFIGURED";
        }
        if (!initialized.get()) {
            return "INITIALIZING";
        }
        return rabbitAvailable.get() ? "HEALTHY" : "UNHEALTHY";
    }
}