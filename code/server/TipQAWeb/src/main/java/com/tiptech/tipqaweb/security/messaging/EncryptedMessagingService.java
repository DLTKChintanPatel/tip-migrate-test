// LINT_TAG SECURITY_ENCRYPTED_MESSAGING_P6O5N4M3L2K1
package com.tiptech.tipqaweb.security.messaging;

import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import com.tiptech.tipqaweb.security.redis.RedisEncryptionService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

/**
 * Encrypted messaging service for secure transmission of sensitive data
 * in real-time communications
 */
@Service
public class EncryptedMessagingService {
    
    private static final Logger logger = LogManager.getLogger(EncryptedMessagingService.class);
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Autowired
    private RedisEncryptionService redisEncryptionService;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    private static final String ALGORITHM = "AES";
    private static final String TRANSFORMATION = "AES/GCM/NoPadding";
    private static final int GCM_IV_LENGTH = 12;
    private static final int GCM_TAG_LENGTH = 16;
    
    private final SecureRandom secureRandom = new SecureRandom();
    private final SecretKey messageEncryptionKey;
    
    public EncryptedMessagingService() {
        // Generate message encryption key (in production, this should be loaded from secure storage)
        this.messageEncryptionKey = generateMessageEncryptionKey();
    }
    
    /**
     * Encrypted message structure
     */
    public static class EncryptedMessage {
        private String messageId;
        private String encryptedContent;
        private String iv;
        private String sender;
        private String recipient;
        private Instant timestamp;
        private String messageType;
        private Map<String, String> headers;
        
        public EncryptedMessage() {
            this.headers = new HashMap<>();
            this.timestamp = Instant.now();
        }
        
        // Getters and setters
        public String getMessageId() { return messageId; }
        public void setMessageId(String messageId) { this.messageId = messageId; }
        
        public String getEncryptedContent() { return encryptedContent; }
        public void setEncryptedContent(String encryptedContent) { this.encryptedContent = encryptedContent; }
        
        public String getIv() { return iv; }
        public void setIv(String iv) { this.iv = iv; }
        
        public String getSender() { return sender; }
        public void setSender(String sender) { this.sender = sender; }
        
        public String getRecipient() { return recipient; }
        public void setRecipient(String recipient) { this.recipient = recipient; }
        
        public Instant getTimestamp() { return timestamp; }
        public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
        
        public String getMessageType() { return messageType; }
        public void setMessageType(String messageType) { this.messageType = messageType; }
        
        public Map<String, String> getHeaders() { return headers; }
        public void setHeaders(Map<String, String> headers) { this.headers = headers; }
    }
    
    /**
     * Sends an encrypted message to a specific user
     */
    public void sendEncryptedMessage(String recipient, String messageType, Object content, 
                                   String sender, Map<String, String> additionalHeaders) {
        try {
            // Convert content to JSON string
            String jsonContent = convertToJson(content);
            
            // Encrypt the message content
            EncryptedMessage encryptedMessage = encryptMessage(jsonContent, sender, recipient, messageType);
            
            // Add additional headers
            if (additionalHeaders != null) {
                encryptedMessage.getHeaders().putAll(additionalHeaders);
            }
            
            // Send via WebSocket
            String destination = "/user/" + recipient + "/encrypted";
            messagingTemplate.convertAndSend(destination, encryptedMessage);
            
            logger.debug("Encrypted message sent from {} to {} (type: {})", sender, recipient, messageType);
            auditLogger.logEncryptionEvent("MESSAGE_ENCRYPTED_SENT", messageType, true, sender);
            
        } catch (Exception e) {
            logger.error("Failed to send encrypted message from {} to {}", sender, recipient, e);
            auditLogger.logEncryptionEvent("MESSAGE_ENCRYPTION_FAILED", messageType, false, sender);
            throw new RuntimeException("Encrypted message sending failed", e);
        }
    }
    
    /**
     * Sends an encrypted broadcast message to a topic
     */
    public void sendEncryptedBroadcast(String topic, String messageType, Object content, 
                                     String sender, Map<String, String> additionalHeaders) {
        try {
            String jsonContent = convertToJson(content);
            EncryptedMessage encryptedMessage = encryptMessage(jsonContent, sender, "broadcast", messageType);
            
            if (additionalHeaders != null) {
                encryptedMessage.getHeaders().putAll(additionalHeaders);
            }
            
            String destination = "/topic/" + topic + "/encrypted";
            messagingTemplate.convertAndSend(destination, encryptedMessage);
            
            logger.debug("Encrypted broadcast sent to topic {} by {} (type: {})", topic, sender, messageType);
            auditLogger.logEncryptionEvent("BROADCAST_ENCRYPTED_SENT", messageType, true, sender);
            
        } catch (Exception e) {
            logger.error("Failed to send encrypted broadcast to topic {} by {}", topic, sender, e);
            auditLogger.logEncryptionEvent("BROADCAST_ENCRYPTION_FAILED", messageType, false, sender);
            throw new RuntimeException("Encrypted broadcast sending failed", e);
        }
    }
    
    /**
     * Decrypts a received encrypted message
     */
    public String decryptMessage(EncryptedMessage encryptedMessage, String requestingUser) {
        try {
            // Validate message recipient
            if (!canUserDecryptMessage(encryptedMessage, requestingUser)) {
                logger.warn("User {} attempted to decrypt message not intended for them", requestingUser);
                auditLogger.logSecurityViolation("UNAUTHORIZED_MESSAGE_DECRYPTION", requestingUser, null,
                                                "Attempted to decrypt message not intended for user",
                                                Map.of("message_id", encryptedMessage.getMessageId()));
                throw new SecurityException("Unauthorized message decryption attempt");
            }
            
            // Decrypt the content
            String decryptedContent = decryptMessageContent(
                encryptedMessage.getEncryptedContent(), 
                encryptedMessage.getIv()
            );
            
            logger.debug("Message decrypted for user {} (type: {})", 
                        requestingUser, encryptedMessage.getMessageType());
            auditLogger.logEncryptionEvent("MESSAGE_DECRYPTED", encryptedMessage.getMessageType(), 
                                         true, requestingUser);
            
            return decryptedContent;
            
        } catch (SecurityException e) {
            throw e; // Re-throw security exceptions
        } catch (Exception e) {
            logger.error("Failed to decrypt message for user {}", requestingUser, e);
            auditLogger.logEncryptionEvent("MESSAGE_DECRYPTION_FAILED", 
                                         encryptedMessage.getMessageType(), false, requestingUser);
            throw new RuntimeException("Message decryption failed", e);
        }
    }
    
    /**
     * Sends encrypted lock notification
     */
    public void sendLockNotification(String userId, String moduleCode, String recordId, 
                                   String operation, String lockId, Map<String, Object> details) {
        try {
            Map<String, Object> lockData = new HashMap<>();
            lockData.put("module_code", moduleCode);
            lockData.put("record_id", recordId);
            lockData.put("operation", operation);
            lockData.put("lock_id", lockId);
            lockData.put("timestamp", Instant.now().toString());
            
            if (details != null) {
                lockData.putAll(details);
            }
            
            Map<String, String> headers = new HashMap<>();
            headers.put("priority", "high");
            headers.put("category", "lock_operation");
            
            sendEncryptedMessage(userId, "LOCK_NOTIFICATION", lockData, "SYSTEM", headers);
            
            logger.debug("Lock notification sent to user {} for {}/{}", userId, moduleCode, recordId);
            
        } catch (Exception e) {
            logger.error("Failed to send lock notification to user {}", userId, e);
        }
    }
    
    /**
     * Sends encrypted security alert
     */
    public void sendSecurityAlert(String userId, String alertType, String message, 
                                Map<String, String> alertDetails) {
        try {
            Map<String, Object> alertData = new HashMap<>();
            alertData.put("alert_type", alertType);
            alertData.put("message", message);
            alertData.put("timestamp", Instant.now().toString());
            
            if (alertDetails != null) {
                alertData.putAll(alertDetails);
            }
            
            Map<String, String> headers = new HashMap<>();
            headers.put("priority", "critical");
            headers.put("category", "security_alert");
            headers.put("requires_acknowledgment", "true");
            
            sendEncryptedMessage(userId, "SECURITY_ALERT", alertData, "SECURITY_SYSTEM", headers);
            
            logger.info("Security alert sent to user {}: {}", userId, alertType);
            
        } catch (Exception e) {
            logger.error("Failed to send security alert to user {}", userId, e);
        }
    }
    
    /**
     * Sends encrypted system notification
     */
    public void sendSystemNotification(String topic, String notificationType, String message, 
                                     Map<String, Object> notificationData) {
        try {
            Map<String, Object> systemData = new HashMap<>();
            systemData.put("notification_type", notificationType);
            systemData.put("message", message);
            systemData.put("timestamp", Instant.now().toString());
            
            if (notificationData != null) {
                systemData.putAll(notificationData);
            }
            
            Map<String, String> headers = new HashMap<>();
            headers.put("priority", "normal");
            headers.put("category", "system_notification");
            
            sendEncryptedBroadcast(topic, "SYSTEM_NOTIFICATION", systemData, "SYSTEM", headers);
            
            logger.debug("System notification broadcast to topic {}: {}", topic, notificationType);
            
        } catch (Exception e) {
            logger.error("Failed to send system notification to topic {}", topic, e);
        }
    }
    
    /**
     * Encrypts message content
     */
    private EncryptedMessage encryptMessage(String content, String sender, String recipient, String messageType) {
        try {
            // Generate random IV
            byte[] iv = new byte[GCM_IV_LENGTH];
            secureRandom.nextBytes(iv);
            
            // Initialize cipher
            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH * 8, iv);
            cipher.init(Cipher.ENCRYPT_MODE, messageEncryptionKey, parameterSpec);
            
            // Encrypt the content
            byte[] encryptedData = cipher.doFinal(content.getBytes(StandardCharsets.UTF_8));
            
            // Create encrypted message
            EncryptedMessage encryptedMessage = new EncryptedMessage();
            encryptedMessage.setMessageId(generateMessageId());
            encryptedMessage.setEncryptedContent(Base64.getEncoder().encodeToString(encryptedData));
            encryptedMessage.setIv(Base64.getEncoder().encodeToString(iv));
            encryptedMessage.setSender(sender);
            encryptedMessage.setRecipient(recipient);
            encryptedMessage.setMessageType(messageType);
            encryptedMessage.getHeaders().put("encryption", "AES-GCM");
            encryptedMessage.getHeaders().put("version", "1.0");
            
            return encryptedMessage;
            
        } catch (Exception e) {
            logger.error("Failed to encrypt message content", e);
            throw new RuntimeException("Message encryption failed", e);
        }
    }
    
    /**
     * Decrypts message content
     */
    private String decryptMessageContent(String encryptedContent, String ivString) {
        try {
            // Decode data
            byte[] encryptedData = Base64.getDecoder().decode(encryptedContent);
            byte[] iv = Base64.getDecoder().decode(ivString);
            
            // Initialize cipher
            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            GCMParameterSpec parameterSpec = new GCMParameterSpec(GCM_TAG_LENGTH * 8, iv);
            cipher.init(Cipher.DECRYPT_MODE, messageEncryptionKey, parameterSpec);
            
            // Decrypt the data
            byte[] decryptedData = cipher.doFinal(encryptedData);
            
            return new String(decryptedData, StandardCharsets.UTF_8);
            
        } catch (Exception e) {
            logger.error("Failed to decrypt message content", e);
            throw new RuntimeException("Message decryption failed", e);
        }
    }
    
    /**
     * Checks if a user can decrypt a specific message
     */
    private boolean canUserDecryptMessage(EncryptedMessage message, String userId) {
        // User can decrypt if they are the recipient or if it's a broadcast message
        return userId.equals(message.getRecipient()) || 
               "broadcast".equals(message.getRecipient()) ||
               // Admin users can decrypt any message (for monitoring purposes)
               isAdminUser(userId);
    }
    
    /**
     * Checks if user has admin privileges
     */
    private boolean isAdminUser(String userId) {
        // Placeholder for admin check - would integrate with RBAC system
        return userId != null && userId.startsWith("admin_");
    }
    
    /**
     * Converts object to JSON string
     */
    private String convertToJson(Object content) {
        // Simplified conversion - in real implementation would use Jackson ObjectMapper
        if (content instanceof String) {
            return (String) content;
        } else {
            return content.toString();
        }
    }
    
    /**
     * Generates a unique message ID
     */
    private String generateMessageId() {
        return "msg_" + System.currentTimeMillis() + "_" + secureRandom.nextInt(10000);
    }
    
    /**
     * Generates encryption key for messages
     */
    private SecretKey generateMessageEncryptionKey() {
        try {
            KeyGenerator keyGenerator = KeyGenerator.getInstance(ALGORITHM);
            keyGenerator.init(256); // 256-bit key
            return keyGenerator.generateKey();
        } catch (Exception e) {
            logger.error("Failed to generate message encryption key", e);
            throw new RuntimeException("Message encryption key generation failed", e);
        }
    }
    
    /**
     * Gets encryption statistics for monitoring
     */
    public Map<String, Object> getEncryptionStatistics() {
        Map<String, Object> stats = new HashMap<>();
        
        try {
            stats.put("encryption_algorithm", TRANSFORMATION);
            stats.put("key_length", 256);
            stats.put("iv_length", GCM_IV_LENGTH);
            stats.put("tag_length", GCM_TAG_LENGTH);
            stats.put("service_status", "active");
            stats.put("timestamp", Instant.now().toString());
            
        } catch (Exception e) {
            logger.error("Error getting encryption statistics", e);
            stats.put("error", "Failed to retrieve statistics");
        }
        
        return stats;
    }
}