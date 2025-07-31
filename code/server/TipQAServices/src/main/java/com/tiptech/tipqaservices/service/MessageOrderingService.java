package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.SyncMessageDTO;
import java.util.List;

public interface MessageOrderingService {
    
    /**
     * Generate next sequence number for a given record
     */
    Long generateSequenceNumber(String recordId, String recordType);
    
    /**
     * Order messages by sequence number and timestamp
     */
    List<SyncMessageDTO> orderMessages(List<SyncMessageDTO> messages);
    
    /**
     * Check if message is duplicate
     */
    boolean isDuplicate(SyncMessageDTO message);
    
    /**
     * Mark message as processed to prevent duplicates
     */
    void markMessageProcessed(SyncMessageDTO message);
    
    /**
     * Get next expected sequence number for a record
     */
    Long getNextExpectedSequence(String recordId, String recordType);
    
    /**
     * Buffer out-of-order messages
     */
    void bufferOutOfOrderMessage(SyncMessageDTO message);
    
    /**
     * Get buffered messages that can now be processed
     */
    List<SyncMessageDTO> getProcessableBufferedMessages(String recordId, String recordType);
    
    /**
     * Clean up old processed message records
     */
    void cleanupOldRecords();
    
    /**
     * Validate message sequence integrity
     */
    boolean validateSequenceIntegrity(SyncMessageDTO message);
    
    /**
     * Handle sequence gap detection and recovery
     */
    void handleSequenceGap(String recordId, String recordType, Long expectedSequence, Long actualSequence);
}