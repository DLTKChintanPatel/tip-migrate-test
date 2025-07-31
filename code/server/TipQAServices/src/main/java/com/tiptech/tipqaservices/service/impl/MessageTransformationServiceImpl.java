package com.tiptech.tipqaservices.service.impl;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.SyncMessageDTO;
import com.tiptech.tipqaservices.service.MessageTransformationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;
import java.util.zip.GZIPInputStream;
import java.util.zip.GZIPOutputStream;

@Service
public class MessageTransformationServiceImpl implements MessageTransformationService {

    @Autowired
    private ObjectMapper objectMapper;

    @Override
    public String transformWebSocketToRedis(SyncMessageDTO message) {
        try {
            // Validate message before transformation
            if (!validateMessage(message)) {
                throw new IllegalArgumentException("Invalid message: " + message);
            }

            // Calculate and set checksum
            message.setChecksum(calculateChecksum(message));

            // Serialize to JSON
            String jsonMessage = serializeMessage(message);

            // Compress if message is large
            if (jsonMessage.length() > 1024) {
                return compressMessage(jsonMessage);
            }

            return jsonMessage;
        } catch (Exception e) {
            throw new RuntimeException("Failed to transform WebSocket message to Redis format", e);
        }
    }

    @Override
    public SyncMessageDTO transformRedisToWebSocket(String redisMessage) {
        try {
            // Try to decompress first
            String jsonMessage = redisMessage;
            if (isCompressed(redisMessage)) {
                jsonMessage = decompressMessage(redisMessage);
            }

            // Deserialize from JSON
            SyncMessageDTO message = deserializeMessage(jsonMessage);

            // Validate message integrity
            String expectedChecksum = message.getChecksum();
            message.setChecksum(null); // Remove checksum for validation
            String actualChecksum = calculateChecksum(message);
            message.setChecksum(expectedChecksum); // Restore checksum

            if (!actualChecksum.equals(expectedChecksum)) {
                throw new SecurityException("Message integrity check failed");
            }

            return message;
        } catch (Exception e) {
            throw new RuntimeException("Failed to transform Redis message to WebSocket format", e);
        }
    }

    @Override
    public boolean validateMessage(SyncMessageDTO message) {
        if (message == null) {
            return false;
        }

        // Required fields validation
        if (message.getMessageId() == null || message.getMessageId().trim().isEmpty()) {
            return false;
        }

        if (message.getRecordId() == null || message.getRecordId().trim().isEmpty()) {
            return false;
        }

        if (message.getRecordType() == null || message.getRecordType().trim().isEmpty()) {
            return false;
        }

        if (message.getOperation() == null) {
            return false;
        }

        if (message.getUserId() == null || message.getUserId().trim().isEmpty()) {
            return false;
        }

        if (message.getSessionId() == null || message.getSessionId().trim().isEmpty()) {
            return false;
        }

        if (message.getTimestamp() == null) {
            return false;
        }

        // Business logic validation
        if (message.getVersion() != null && message.getVersion() < 0) {
            return false;
        }

        if (message.getPreviousVersion() != null && message.getPreviousVersion() < 0) {
            return false;
        }

        if (message.getRetryCount() != null && message.getRetryCount() < 0) {
            return false;
        }

        return true;
    }

    @Override
    public String calculateChecksum(SyncMessageDTO message) {
        try {
            // Create a copy without checksum for consistent hashing
            SyncMessageDTO messageCopy = deserializeMessage(serializeMessage(message));
            messageCopy.setChecksum(null);

            String messageContent = serializeMessage(messageCopy);
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(messageContent.getBytes());
            return Base64.getEncoder().encodeToString(hash);
        } catch (Exception e) {
            throw new RuntimeException("Failed to calculate message checksum", e);
        }
    }

    @Override
    public String compressMessage(String message) {
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream();
             GZIPOutputStream gzos = new GZIPOutputStream(baos)) {

            gzos.write(message.getBytes());
            gzos.finish();
            return Base64.getEncoder().encodeToString(baos.toByteArray());
        } catch (IOException e) {
            throw new RuntimeException("Failed to compress message", e);
        }
    }

    @Override
    public String decompressMessage(String compressedMessage) {
        try {
            byte[] compressed = Base64.getDecoder().decode(compressedMessage);
            try (ByteArrayInputStream bais = new ByteArrayInputStream(compressed);
                 GZIPInputStream gzis = new GZIPInputStream(bais);
                 ByteArrayOutputStream baos = new ByteArrayOutputStream()) {

                byte[] buffer = new byte[1024];
                int len;
                while ((len = gzis.read(buffer)) != -1) {
                    baos.write(buffer, 0, len);
                }
                return baos.toString();
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to decompress message", e);
        }
    }

    @Override
    public String serializeMessage(SyncMessageDTO message) {
        try {
            return objectMapper.writeValueAsString(message);
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Failed to serialize message", e);
        }
    }

    @Override
    public SyncMessageDTO deserializeMessage(String json) {
        try {
            return objectMapper.readValue(json, SyncMessageDTO.class);
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Failed to deserialize message", e);
        }
    }

    private boolean isCompressed(String message) {
        try {
            byte[] decoded = Base64.getDecoder().decode(message);
            // GZIP magic number check
            return decoded.length >= 2 && 
                   (decoded[0] & 0xFF) == 0x1F && 
                   (decoded[1] & 0xFF) == 0x8B;
        } catch (Exception e) {
            return false;
        }
    }
}