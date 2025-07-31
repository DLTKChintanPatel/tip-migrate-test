// LINT_TAG SECURITY_AUDIT_STORAGE_G5F4E3D2C1B0
package com.tiptech.tipqaweb.security.audit;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.scheduling.annotation.Async;

import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.CompletableFuture;

/**
 * Secure storage system for security audit events with file-based persistence
 * and optional database integration
 */
@Component
public class SecurityAuditStorage {
    
    private static final Logger logger = LogManager.getLogger(SecurityAuditStorage.class);
    
    @Value("${security.audit.storage.enabled:true}")
    private boolean auditStorageEnabled;
    
    @Value("${security.audit.storage.path:./logs/security-audit}")
    private String auditStoragePath;
    
    @Value("${security.audit.storage.max-file-size:10485760}") // 10MB
    private long maxFileSize;
    
    @Value("${security.audit.storage.retention-days:90}")
    private int retentionDays;
    
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd");
    
    /**
     * Stores security audit event asynchronously
     */
    @Async
    public CompletableFuture<Void> storeAuditEvent(SecurityAuditLogger.SecurityAuditEvent event) {
        if (!auditStorageEnabled) {
            return CompletableFuture.completedFuture(null);
        }
        
        try {
            // Store to file
            storeToFile(event);
            
            // TODO: Store to database if configured
            // storeToDatabase(event);
            
        } catch (Exception e) {
            logger.error("Failed to store audit event", e);
        }
        
        return CompletableFuture.completedFuture(null);
    }
    
    /**
     * Stores audit event to daily rotating log files
     */
    private void storeToFile(SecurityAuditLogger.SecurityAuditEvent event) throws IOException {
        // Create audit directory if it doesn't exist
        Path auditDir = Paths.get(auditStoragePath);
        if (!Files.exists(auditDir)) {
            Files.createDirectories(auditDir);
        }
        
        // Generate filename based on current date
        String dateString = LocalDate.now().format(DATE_FORMATTER);
        String filename = String.format("security-audit-%s.log", dateString);
        Path filePath = auditDir.resolve(filename);
        
        // Check file size and rotate if necessary
        if (Files.exists(filePath) && Files.size(filePath) > maxFileSize) {
            rotateLogFile(filePath);
        }
        
        // Write audit event to file
        try (BufferedWriter writer = new BufferedWriter(new FileWriter(filePath.toFile(), true))) {
            writer.write(formatAuditEvent(event));
            writer.newLine();
            writer.flush();
        }
    }
    
    /**
     * Rotates log file when it exceeds maximum size
     */
    private void rotateLogFile(Path filePath) throws IOException {
        String originalName = filePath.getFileName().toString();
        String baseName = originalName.substring(0, originalName.lastIndexOf('.'));
        String extension = originalName.substring(originalName.lastIndexOf('.'));
        
        int rotationNumber = 1;
        Path rotatedPath;
        do {
            String rotatedName = String.format("%s.%d%s", baseName, rotationNumber, extension);
            rotatedPath = filePath.getParent().resolve(rotatedName);
            rotationNumber++;
        } while (Files.exists(rotatedPath));
        
        Files.move(filePath, rotatedPath);
        logger.info("Rotated audit log file: {} -> {}", filePath.getFileName(), rotatedPath.getFileName());
    }
    
    /**
     * Formats audit event for file storage
     */
    private String formatAuditEvent(SecurityAuditLogger.SecurityAuditEvent event) {
        StringBuilder sb = new StringBuilder();
        
        // Basic event information
        sb.append(event.getTimestamp().toString())
          .append(" | ").append(event.getEventType())
          .append(" | ").append(event.isSuccess() ? "SUCCESS" : "FAILURE")
          .append(" | User: ").append(event.getUsername() != null ? event.getUsername() : "UNKNOWN")
          .append(" | IP: ").append(event.getIpAddress() != null ? event.getIpAddress() : "UNKNOWN")
          .append(" | ").append(event.getDescription());
        
        // Add metadata if present
        if (event.getMetadata() != null && !event.getMetadata().isEmpty()) {
            sb.append(" | Metadata: {");
            event.getMetadata().forEach((key, value) -> 
                sb.append(key).append("=").append(value).append(", "));
            // Remove trailing comma and space
            if (sb.toString().endsWith(", ")) {
                sb.setLength(sb.length() - 2);
            }
            sb.append("}");
        }
        
        return sb.toString();
    }
    
    /**
     * Cleans up old audit files based on retention policy
     */
    @Async
    public void cleanupOldAuditFiles() {
        if (!auditStorageEnabled) {
            return;
        }
        
        try {
            Path auditDir = Paths.get(auditStoragePath);
            if (!Files.exists(auditDir)) {
                return;
            }
            
            LocalDate cutoffDate = LocalDate.now().minusDays(retentionDays);
            
            Files.list(auditDir)
                .filter(path -> path.getFileName().toString().startsWith("security-audit-"))
                .filter(path -> {
                    try {
                        String filename = path.getFileName().toString();
                        // Extract date from filename (security-audit-yyyy-MM-dd.log)
                        int startIndex = filename.indexOf('-', filename.indexOf('-') + 1) + 1;
                        int endIndex = filename.lastIndexOf('.');
                        if (startIndex > 0 && endIndex > startIndex) {
                            String dateString = filename.substring(startIndex, endIndex);
                            LocalDate fileDate = LocalDate.parse(dateString, DATE_FORMATTER);
                            return fileDate.isBefore(cutoffDate);
                        }
                    } catch (Exception e) {
                        logger.warn("Could not parse date from audit file: {}", path.getFileName());
                    }
                    return false;
                })
                .forEach(path -> {
                    try {
                        Files.delete(path);
                        logger.info("Deleted old audit file: {}", path.getFileName());
                    } catch (IOException e) {
                        logger.error("Failed to delete old audit file: {}", path.getFileName(), e);
                    }
                });
                
        } catch (Exception e) {
            logger.error("Failed to cleanup old audit files", e);
        }
    }
    
    /**
     * Gets the current size of audit storage directory
     */
    public long getAuditStorageSize() {
        try {
            Path auditDir = Paths.get(auditStoragePath);
            if (!Files.exists(auditDir)) {
                return 0;
            }
            
            return Files.walk(auditDir)
                .filter(Files::isRegularFile)
                .mapToLong(path -> {
                    try {
                        return Files.size(path);
                    } catch (IOException e) {
                        return 0;
                    }
                })
                .sum();
                
        } catch (Exception e) {
            logger.error("Failed to calculate audit storage size", e);
            return -1;
        }
    }
    
    /**
     * Gets the number of audit files
     */
    public int getAuditFileCount() {
        try {
            Path auditDir = Paths.get(auditStoragePath);
            if (!Files.exists(auditDir)) {
                return 0;
            }
            
            return (int) Files.list(auditDir)
                .filter(Files::isRegularFile)
                .filter(path -> path.getFileName().toString().startsWith("security-audit-"))
                .count();
                
        } catch (Exception e) {
            logger.error("Failed to count audit files", e);
            return -1;
        }
    }
}