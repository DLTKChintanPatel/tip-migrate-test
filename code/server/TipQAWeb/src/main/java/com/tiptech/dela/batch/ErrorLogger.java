package com.tiptech.dela.batch;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Component;

import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.text.SimpleDateFormat;
import java.util.Date;

/**
 * Logs errors to dela_sync_errors.log in TipQA/logs directory
 *
 * THREAD SAFETY:
 * - All log() methods are synchronized via lock object
 * - Safe for concurrent access from multiple processing threads
 * - File writes are serialized to prevent corruption and interleaved writes
 *
 * Task 2536144: One-time sync of DMS documents to Vector DB
 * Task 2568751: Move batch job logs to TipQA/logs directory
 *
 * @author Ragini Khandelwal
 * @version 1.0.0 (Thread-safe)
 */
@Component
@Lazy
public class ErrorLogger {

    private static final Logger logger = LogManager.getLogger(ErrorLogger.class);
    private static final String ERROR_LOG_FILE = System.getProperty("catalina.home") + "/TipQA/logs/dela_sync_errors.log";
    private final SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
    private final Object lock = new Object();

    /**
     * Log an error to the error log file
     *
     * @param dmsn Document management serial number
     * @param businessUnit Business unit
     * @param errorType Type of error (e.g., FILE_NOT_FOUND, EXTRACTION_FAILED)
     * @param errorMessage Detailed error message
     */
    public void log(long dmsn, String businessUnit, String errorType, String errorMessage) {
        synchronized (lock) {
            try (PrintWriter writer = new PrintWriter(new FileWriter(ERROR_LOG_FILE, true))) {
                String timestamp = dateFormat.format(new Date());
                String logEntry = String.format("%s | ERROR | DMSN:%d | BU:%s | %s | %s",
                    timestamp, dmsn, businessUnit, errorType, errorMessage);

                writer.println(logEntry);
                logger.error(logEntry);

            } catch (IOException e) {
                logger.error("Failed to write to error log: {}", e.getMessage());
            }
        }
    }

    /**
     * Log an error without business unit (for cases where it's not available)
     */
    public void log(long dmsn, String errorType, String errorMessage) {
        log(dmsn, "UNKNOWN", errorType, errorMessage);
    }
}
