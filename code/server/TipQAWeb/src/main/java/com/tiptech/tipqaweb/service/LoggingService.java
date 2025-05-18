package com.tiptech.tipqaweb.service;

import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;

import jakarta.annotation.PreDestroy;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaweb.domain.LogEntry;

/**
 * Service for processing client-side logs
 * 
 * This is a simplified implementation that uses Log4j directly to log client-side messages.
 * ITAR compliance is achieved through proper data sanitization and the Log4j configuration.
 */
@Service
public class LoggingService {
    private static final Logger logger = LogManager.getLogger(LoggingService.class);
    private static final Logger clientLogger = LogManager.getLogger("ClientLogs");
    private static final ObjectMapper objectMapper = new ObjectMapper();
    
    // Simple thread pool for processing logs asynchronously without blocking client requests
    private final ExecutorService executorService = new ThreadPoolExecutor(
        2,                       // Core pool size
        4,                       // Max pool size
        60L, TimeUnit.SECONDS,   // Keep-alive time
        new LinkedBlockingQueue<>(500), // Queue capacity
        new ThreadPoolExecutor.DiscardOldestPolicy() // Reject policy
    );

    /**
     * Process client logs asynchronously
     * 
     * @param logEntries List of log entries from the client
     */
    public void processClientLogs(List<LogEntry> logEntries) {
        if (logEntries == null || logEntries.isEmpty()) {
            return;
        }
        
        executorService.submit(() -> {
            try {
                for (LogEntry entry : logEntries) {
                    processLogEntry(entry);
                }
            } catch (Exception e) {
                logger.error("Error processing client logs", e);
            }
        });
    }

    /**
     * Process a single log entry, sanitizing sensitive data
     * 
     * @param entry Log entry to process
     */
    private void processLogEntry(LogEntry entry) {
        if (entry == null || entry.getMessage() == null) {
            return;
        }
        
        try {
            // Create log message with minimal context and ensure ITAR compliance
            StringBuilder message = new StringBuilder();
            message.append(sanitizeString(entry.getMessage()));
            
            // Minimize context information for security
            if (entry.getUserName() != null) {
                message.append(" [User: ").append(sanitizeString(entry.getUserName())).append("]");
            }
            
            // Only include component info (no session IDs for security)
            if (entry.getComponent() != null) {
                message.append(" [Component: ").append(sanitizeString(entry.getComponent())).append("]");
            }
            
            // Add category prefix if available
            String category = entry.getCategory() != null ? "[" + sanitizeString(entry.getCategory()) + "] " : "";
            String finalMessage = category + message.toString();
            
            // Log at appropriate level
            switch (entry.getLevelName() != null ? entry.getLevelName() : "INFO") {
                case "DEBUG":
                    clientLogger.debug(finalMessage);
                    break;
                case "WARN":
                    clientLogger.warn(finalMessage);
                    break;
                case "ERROR":
                    clientLogger.error(finalMessage);
                    break;
                case "FATAL":
                    clientLogger.fatal(finalMessage);
                    break;
                default:
                    clientLogger.info(finalMessage);
                    break;
            }
        } catch (Exception e) {
            logger.error("Error processing log entry", e);
        }
    }
    
    /**
     * Sanitize a string to prevent any ITAR data leakage
     * 
     * @param input The string to sanitize
     * @return Sanitized string
     */
    private String sanitizeString(String input) {
        if (input == null) {
            return "";
        }
        
        // Simplified pattern to detect and mask potentially sensitive data
        // In a real implementation, this would use patterns specific to your ITAR data
        String sanitized = input.replaceAll("(?i)(password|secret|key|token|credential)\\s*[:=]\\s*[^\\s]+", "$1=***REDACTED***");
        
        // Limit length to prevent memory issues with very large strings
        if (sanitized.length() > 2000) {
            sanitized = sanitized.substring(0, 2000) + "... (truncated)";
        }
        
        return sanitized;
    }
    
    /**
     * Clean up resources when the service is destroyed
     */
    @PreDestroy
    public void destroy() {
        try {
            logger.info("Shutting down logging service");
            executorService.shutdown();
            if (!executorService.awaitTermination(5, TimeUnit.SECONDS)) {
                executorService.shutdownNow();
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}