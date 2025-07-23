package com.tiptech.tipqaweb.service;

import org.springframework.amqp.core.AmqpAdmin;
import org.springframework.amqp.rabbit.connection.CachingConnectionFactory;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Properties;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicReference;

@Service
public class RabbitMQHealthCheckService {

    private static final Logger logger = LogManager.getLogger(RabbitMQHealthCheckService.class);
    
    @Autowired(required = false)
    private AmqpAdmin amqpAdmin;

    
    @Autowired(required = false)
    private ConnectionFactory sharedConnectionFactory;

    @Value("${rabbitmq.healthcheck.interval:30000}")
    private long healthCheckInterval;

    @Value("${rabbitmq.healthcheck.email.enabled:false}")
    private boolean emailNotificationEnabled;

    @Value("${rabbitmq.healthcheck.email.recipient}")
    private String emailRecipient;

    @Value("${rabbitmq.healthcheck.email.cooldown:3600000}")
    private long emailCooldownMs; // 1 hour default
    

    private final AtomicBoolean rabbitAvailable = new AtomicBoolean(false);
    private final AtomicBoolean initialized = new AtomicBoolean(false);
    private final AtomicReference<LocalDateTime> lastEmailSent = new AtomicReference<>();
    private int consecutiveFailures = 0;
    private static final int EMAIL_THRESHOLD = 3; // Send email after 3 consecutive failures

    @PostConstruct
    public void init() {
        if (sharedConnectionFactory == null) {
            logger.warn("RabbitMQ health check disabled - shared connection factory not available");
            initialized.set(true);
            return;
        }
        
        logger.info("RabbitMQ health check service initialized with shared connection factory, interval: {}ms", healthCheckInterval);
        // Perform initial health check
        checkRabbitMQHealth();
        initialized.set(true);
    }

    @Scheduled(fixedDelayString = "${rabbitmq.healthcheck.interval:30000}")
    public void scheduledHealthCheck() {
        if (sharedConnectionFactory == null) {
            return;
        }
        checkRabbitMQHealth();
    }

    private void checkRabbitMQHealth() {
        try {
            // Check RabbitMQ connectivity using shared connection factory
            // Use try-with-resources to ensure connection is properly closed
            try (var connection = sharedConnectionFactory.createConnection()) {
                boolean isHealthy = connection.isOpen();
                
                boolean previousState = rabbitAvailable.get();
                rabbitAvailable.set(isHealthy);
                
                if (isHealthy && !previousState) {
                    logger.info("RabbitMQ connection restored - health check passed");
                    consecutiveFailures = 0; // Reset failure counter on recovery
                    sendRecoveryEmail();
                } else if (!isHealthy && previousState) {
                    logger.warn("RabbitMQ connection lost - health check failed");
                    handleHealthCheckFailure("RabbitMQ connection not open");
                } else if (isHealthy) {
                    logger.debug("RabbitMQ health check passed");
                    consecutiveFailures = 0; // Reset failure counter
                } else {
                    logger.warn("RabbitMQ health check failed - connection not open");
                    handleHealthCheckFailure("RabbitMQ connection not open");
                }
                
            }
        } catch (org.springframework.amqp.AmqpConnectException e) {
            logger.debug("RabbitMQ health check failed - connection unavailable: {}", e.getMessage());
            boolean previousState = rabbitAvailable.get();
            rabbitAvailable.set(false);
            
            if (previousState) {
                logger.error("RabbitMQ connection lost - connection exception");
                handleHealthCheckFailure("RabbitMQ connection exception: " + e.getMessage());
            } else {
                logger.debug("RabbitMQ still unavailable - health check failed");
                handleHealthCheckFailure("RabbitMQ connection exception: " + e.getMessage());
            }
        } catch (Exception e) {
            logger.warn("RabbitMQ health check failed with unexpected exception: {}", e.getMessage());
            boolean previousState = rabbitAvailable.get();
            rabbitAvailable.set(false);
            
            if (previousState) {
                logger.error("RabbitMQ connection lost - unexpected exception");
                handleHealthCheckFailure("RabbitMQ connection exception: " + e.getMessage());
            } else {
                logger.debug("RabbitMQ still unavailable - health check failed");
                handleHealthCheckFailure("RabbitMQ connection exception: " + e.getMessage());
            }
        }
    }

    public boolean isInitialized() {
        return initialized.get();
    }


    private void handleHealthCheckFailure(String failureReason) {
        consecutiveFailures++;
        logger.debug("RabbitMQ health check failure #{}: {}", consecutiveFailures, failureReason);
        
        if (consecutiveFailures >= EMAIL_THRESHOLD) {
            sendFailureEmail(failureReason);
        }
    }

    private void sendFailureEmail(String failureReason) {
        if (!emailNotificationEnabled) {
            logger.debug("Email notification disabled or service not available");
            return;
        }

        // Check cooldown period to avoid spam
        LocalDateTime lastSent = lastEmailSent.get();
        LocalDateTime now = LocalDateTime.now();
        
        if (lastSent != null && java.time.Duration.between(lastSent, now).toMillis() < emailCooldownMs) {
            logger.debug("Email notification in cooldown period - skipping");
            return;
        }

        // Send email asynchronously to avoid blocking health check
        CompletableFuture.runAsync(() -> {
            try {
                String subject = "RabbitMQ Health Check Alert - Connection Failed";
                String body = createFailureEmailBody(failureReason, now);
                
                // Use existing notification service to send email
                // Assuming it has an email method or we can extend it
                sendEmailNotification(subject, body);
                
                lastEmailSent.set(now);
                logger.info("RabbitMQ failure email notification sent to: {}", emailRecipient);
                
            } catch (Exception e) {
                logger.error("Failed to send RabbitMQ failure email notification", e);
            }
        });
    }

    private void sendRecoveryEmail() {
        if (!emailNotificationEnabled || lastEmailSent.get() == null) {
            return;
        }

        CompletableFuture.runAsync(() -> {
            try {
                String subject = "RabbitMQ Health Check Alert - Connection Restored";
                String body = createRecoveryEmailBody(LocalDateTime.now());
                
                sendEmailNotification(subject, body);
                logger.info("RabbitMQ recovery email notification sent to: {}", emailRecipient);
                
            } catch (Exception e) {
                logger.error("Failed to send RabbitMQ recovery email notification", e);
            }
        });
    }

    private String createFailureEmailBody(String failureReason, LocalDateTime timestamp) {
        return String.format(
            "RabbitMQ Health Check Failure Alert\n\n" +
            "Timestamp: %s\n" +
            "Consecutive Failures: %d\n" +
            "Failure Reason: %s\n" +
            "Health Check Interval: %d ms\n\n" +
            "Please investigate the RabbitMQ connection immediately.\n\n" +
            "This is an automated alert from the TIP QA Web application.",
            timestamp.format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")),
            consecutiveFailures,
            failureReason,
            healthCheckInterval
        );
    }

    private String createRecoveryEmailBody(LocalDateTime timestamp) {
        return String.format(
            "RabbitMQ Health Check Recovery Alert\n\n" +
            "Timestamp: %s\n" +
            "Status: Connection Restored\n\n" +
            "RabbitMQ connection has been successfully restored and is now healthy.\n\n" +
            "This is an automated alert from the TIP QA Web application.",
            timestamp.format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"))
        );
    }

    private void sendEmailNotification(String subject, String body) {
        // TODO: Implement email sending logic
        // This could be done via:
        // 1. Spring Mail integration
        // 2. External email service API
        // 3. JMS queue for email processing
        // 4. Database queue for batch email processing
        
        logger.info("Email Notification:\nTo: {}\nSubject: {}\nBody:\n{}", 
                   emailRecipient, subject, body);
        
        // For now, just log the email content
        // In production, integrate with your email system
    }

}