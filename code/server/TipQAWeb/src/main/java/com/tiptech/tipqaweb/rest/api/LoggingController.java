package com.tiptech.tipqaweb.rest.api;

import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tiptech.tipqaweb.domain.LogEntry;
import com.tiptech.tipqaweb.service.LoggingService;

/**
 * REST controller for client-side logging
 * 
 * Simple controller that receives log entries from the client and passes them
 * to the LoggingService for processing. This implementation focuses on security
 * and performance without unnecessary complexity.
 */
@RestController
@RequestMapping("/api/logs")
public class LoggingController {
    private static final Logger logger = LogManager.getLogger(LoggingController.class);
    private static final int MAX_BATCH_SIZE = 100;
    private static final AtomicInteger logCounter = new AtomicInteger(0);
    
    @Autowired
    private LoggingService loggingService;
    
    /**
     * Endpoint for receiving logs from the client
     * 
     * @param logEntries List of log entries
     * @return Response indicating success or failure
     */
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> receiveLogs(@RequestBody List<LogEntry> logEntries) {
        try {
            // Basic validation
            if (logEntries == null) {
                return ResponseEntity.badRequest().build();
            }
            
            // Rate limiting to prevent abuse
            if (logEntries.size() > MAX_BATCH_SIZE) {
                logger.warn("Client attempted to send {} logs, exceeding the maximum batch size of {}", 
                           logEntries.size(), MAX_BATCH_SIZE);
                return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).build();
            }
            
            // Occasional logging to track volume without spamming logs
            if (logCounter.incrementAndGet() % 100 == 0) {
                logger.info("Processed {} batches of client logs", logCounter.get());
            }
            
            // Process logs if there are any
            if (!logEntries.isEmpty()) {
                loggingService.processClientLogs(logEntries);
            }
            
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            logger.error("Error processing client logs", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}