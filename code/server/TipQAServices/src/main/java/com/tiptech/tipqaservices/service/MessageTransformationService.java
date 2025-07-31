package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.SyncMessageDTO;

public interface MessageTransformationService {
    
    /**
     * Transform WebSocket message to Redis pub/sub format
     */
    String transformWebSocketToRedis(SyncMessageDTO message);
    
    /**
     * Transform Redis pub/sub message to WebSocket format
     */
    SyncMessageDTO transformRedisToWebSocket(String redisMessage);
    
    /**
     * Validate message integrity
     */
    boolean validateMessage(SyncMessageDTO message);
    
    /**
     * Calculate message checksum for integrity verification
     */
    String calculateChecksum(SyncMessageDTO message);
    
    /**
     * Compress message for network efficiency
     */
    String compressMessage(String message);
    
    /**
     * Decompress message received over network
     */
    String decompressMessage(String compressedMessage);
    
    /**
     * Serialize message to JSON
     */
    String serializeMessage(SyncMessageDTO message);
    
    /**
     * Deserialize JSON to message object
     */
    SyncMessageDTO deserializeMessage(String json);
}