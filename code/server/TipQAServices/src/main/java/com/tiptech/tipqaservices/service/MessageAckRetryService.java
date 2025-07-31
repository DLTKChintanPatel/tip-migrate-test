package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.SyncMessageDTO;
import java.util.List;

public interface MessageAckRetryService {
    
    /**
     * Send message with delivery tracking
     */
    void sendMessageWithTracking(SyncMessageDTO message, String connectionId);
    
    /**
     * Acknowledge message receipt
     */
    void acknowledgeMessage(String messageId, String connectionId);
    
    /**
     * Get pending acknowledgments for connection
     */
    List<SyncMessageDTO> getPendingAcknowledgments(String connectionId);
    
    /**
     * Retry failed message delivery
     */
    void retryMessage(String messageId);
    
    /**
     * Get messages requiring retry
     */
    List<SyncMessageDTO> getRetryQueue();
    
    /**
     * Process retry queue
     */
    void processRetryQueue();
    
    /**
     * Mark message as permanently failed
     */
    void markMessageFailed(String messageId, String reason);
    
    /**
     * Get failed messages for monitoring
     */
    List<SyncMessageDTO> getFailedMessages();
    
    /**
     * Set retry policy parameters
     */
    void setRetryPolicy(int maxRetries, long initialDelayMs, double backoffMultiplier);
    
    /**
     * Clean up old tracking records
     */
    void cleanupOldTrackingRecords();
    
    /**
     * Get delivery statistics
     */
    DeliveryStats getDeliveryStats();
    
    /**
     * Handle connection failure - mark all pending messages for retry
     */
    void handleConnectionFailure(String connectionId);
    
    /**
     * Bulk acknowledge multiple messages
     */
    void bulkAcknowledgeMessages(List<String> messageIds, String connectionId);
    
    /**
     * Check message delivery timeout
     */
    void checkDeliveryTimeouts();
    
    public static class DeliveryStats {
        private long totalSent;
        private long totalAcknowledged;
        private long totalRetried;
        private long totalFailed;
        private double successRate;
        private long averageDeliveryTime;
        
        // Getters and Setters
        public long getTotalSent() { return totalSent; }
        public void setTotalSent(long totalSent) { this.totalSent = totalSent; }
        
        public long getTotalAcknowledged() { return totalAcknowledged; }
        public void setTotalAcknowledged(long totalAcknowledged) { this.totalAcknowledged = totalAcknowledged; }
        
        public long getTotalRetried() { return totalRetried; }
        public void setTotalRetried(long totalRetried) { this.totalRetried = totalRetried; }
        
        public long getTotalFailed() { return totalFailed; }
        public void setTotalFailed(long totalFailed) { this.totalFailed = totalFailed; }
        
        public double getSuccessRate() { return successRate; }
        public void setSuccessRate(double successRate) { this.successRate = successRate; }
        
        public long getAverageDeliveryTime() { return averageDeliveryTime; }
        public void setAverageDeliveryTime(long averageDeliveryTime) { this.averageDeliveryTime = averageDeliveryTime; }
    }
}