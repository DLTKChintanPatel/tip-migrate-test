/**
 * WebSocket Message Batching and Compression Service
 * Optimizes WebSocket performance by batching messages and applying compression
 */
package com.tiptech.tipqaweb.performance.websocket;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.scheduling.annotation.Scheduled;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedQueue;
import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.Queue;
import java.util.zip.GZIPOutputStream;
import java.util.zip.GZIPInputStream;
import java.io.ByteArrayOutputStream;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Base64;

@Service
public class WebSocketMessageBatcher {
    
    private static final Logger logger = LoggerFactory.getLogger(WebSocketMessageBatcher.class);
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Autowired
    private ObjectMapper objectMapper;
    
    // Message queues for batching by topic
    private final Map<String, Queue<BatchableMessage>> messageQueues = new ConcurrentHashMap<>();
    
    // Configuration
    private static final int MAX_BATCH_SIZE = 10;
    private static final int MAX_BATCH_WAIT_MS = 100;
    private static final int COMPRESSION_THRESHOLD = 1024; // Compress messages larger than 1KB
    
    // Message batching statistics
    private final WebSocketStats stats = new WebSocketStats();
    
    /**
     * Queue a message for batching instead of sending immediately
     * Improves performance by reducing WebSocket send operations
     */
    public void queueMessage(String topic, Object message, String messageType) {
        try {
            BatchableMessage batchMessage = new BatchableMessage();
            batchMessage.setTopic(topic);
            batchMessage.setMessage(message);
            batchMessage.setMessageType(messageType);
            batchMessage.setTimestamp(System.currentTimeMillis());
            
            // Get or create queue for this topic
            Queue<BatchableMessage> queue = messageQueues.computeIfAbsent(topic, k -> new ConcurrentLinkedQueue<>());
            queue.offer(batchMessage);
            
            stats.incrementQueuedMessages();
            
            // Check if we should flush immediately (queue size or high priority)
            if (queue.size() >= MAX_BATCH_SIZE || isHighPriorityMessage(messageType)) {
                flushQueue(topic);
            }
            
        } catch (Exception e) {
            logger.error("Error queuing message for topic: {}", topic, e);
            // Fallback to immediate send
            sendMessageImmediately(topic, message);
        }
    }
    
    /**
     * Send high-priority messages immediately without batching
     */
    public void sendUrgentMessage(String topic, Object message, String messageType) {
        try {
            if (shouldCompressMessage(message)) {
                CompressedMessage compressed = compressMessage(message, messageType);
                messagingTemplate.convertAndSend("/topics/" + topic, compressed);
                stats.incrementCompressedMessages();
            } else {
                messagingTemplate.convertAndSend("/topics/" + topic, message);
            }
            
            stats.incrementSentMessages();
            
        } catch (Exception e) {
            logger.error("Error sending urgent message to topic: {}", topic, e);
        }
    }
    
    /**
     * Scheduled task to flush message queues periodically
     * Ensures messages don't wait too long even in low-traffic scenarios
     */
    @Scheduled(fixedDelay = MAX_BATCH_WAIT_MS)
    public void flushAllQueues() {
        long currentTime = System.currentTimeMillis();
        
        for (Map.Entry<String, Queue<BatchableMessage>> entry : messageQueues.entrySet()) {
            String topic = entry.getKey();
            Queue<BatchableMessage> queue = entry.getValue();
            
            if (!queue.isEmpty()) {
                // Check if oldest message has been waiting too long
                BatchableMessage oldest = queue.peek();
                if (oldest != null && (currentTime - oldest.getTimestamp()) >= MAX_BATCH_WAIT_MS) {
                    flushQueue(topic);
                }
            }
        }
    }
    
    /**
     * Flush all messages in a specific topic queue
     */
    private void flushQueue(String topic) {
        Queue<BatchableMessage> queue = messageQueues.get(topic);
        if (queue == null || queue.isEmpty()) {
            return;
        }
        
        try {
            List<BatchableMessage> batch = new ArrayList<>();
            BatchableMessage message;
            
            // Collect messages for batching
            while ((message = queue.poll()) != null && batch.size() < MAX_BATCH_SIZE) {
                batch.add(message);
            }
            
            if (!batch.isEmpty()) {
                if (batch.size() == 1) {
                    // Send single message directly
                    BatchableMessage single = batch.get(0);
                    sendMessageImmediately(topic, single.getMessage());
                } else {
                    // Send as batch
                    sendBatchMessage(topic, batch);
                }
                
                stats.incrementFlushedBatches();
                stats.addBatchSize(batch.size());
            }
            
        } catch (Exception e) {
            logger.error("Error flushing queue for topic: {}", topic, e);
        }
    }
    
    /**
     * Send a batch of messages as a single WebSocket message
     */
    private void sendBatchMessage(String topic, List<BatchableMessage> batch) {
        try {
            BatchedMessage batchedMessage = new BatchedMessage();
            batchedMessage.setBatchId(generateBatchId());
            batchedMessage.setTopic(topic);
            batchedMessage.setMessageCount(batch.size());
            batchedMessage.setTimestamp(System.currentTimeMillis());
            
            List<Object> messages = new ArrayList<>();
            List<String> messageTypes = new ArrayList<>();
            
            for (BatchableMessage msg : batch) {
                messages.add(msg.getMessage());
                messageTypes.add(msg.getMessageType());
            }
            
            batchedMessage.setMessages(messages);
            batchedMessage.setMessageTypes(messageTypes);
            
            // Check if batch should be compressed
            if (shouldCompressMessage(batchedMessage)) {
                CompressedMessage compressed = compressMessage(batchedMessage, "BATCH");
                messagingTemplate.convertAndSend("/topics/" + topic, compressed);
                stats.incrementCompressedMessages();
            } else {
                messagingTemplate.convertAndSend("/topics/" + topic, batchedMessage);
            }
            
            stats.incrementSentMessages();
            
        } catch (Exception e) {
            logger.error("Error sending batch message to topic: {}", topic, e);
            
            // Fallback: send messages individually
            for (BatchableMessage msg : batch) {
                sendMessageImmediately(topic, msg.getMessage());
            }
        }
    }
    
    /**
     * Send message immediately without batching (fallback)
     */
    private void sendMessageImmediately(String topic, Object message) {
        try {
            messagingTemplate.convertAndSend("/topics/" + topic, message);
            stats.incrementSentMessages();
        } catch (Exception e) {
            logger.error("Error sending immediate message to topic: {}", topic, e);
        }
    }
    
    /**
     * Compress message if it exceeds threshold size
     */
    private CompressedMessage compressMessage(Object message, String messageType) throws IOException {
        String jsonString = objectMapper.writeValueAsString(message);
        
        if (jsonString.length() < COMPRESSION_THRESHOLD) {
            // Don't compress small messages
            CompressedMessage result = new CompressedMessage();
            result.setCompressed(false);
            result.setData(jsonString);
            result.setMessageType(messageType);
            result.setOriginalSize(jsonString.length());
            result.setCompressedSize(jsonString.length());
            return result;
        }
        
        // Compress the message
        byte[] compressed = gzipCompress(jsonString);
        String encodedData = Base64.getEncoder().encodeToString(compressed);
        
        CompressedMessage result = new CompressedMessage();
        result.setCompressed(true);
        result.setData(encodedData);
        result.setMessageType(messageType);
        result.setOriginalSize(jsonString.length());
        result.setCompressedSize(compressed.length);
        
        double compressionRatio = (double) compressed.length / jsonString.length();
        stats.addCompressionRatio(compressionRatio);
        
        logger.debug("Compressed message from {} bytes to {} bytes (ratio: {:.2f})", 
            jsonString.length(), compressed.length, compressionRatio);
        
        return result;
    }
    
    /**
     * Check if message should be compressed
     */
    private boolean shouldCompressMessage(Object message) {
        try {
            String jsonString = objectMapper.writeValueAsString(message);
            return jsonString.length() >= COMPRESSION_THRESHOLD;
        } catch (Exception e) {
            logger.warn("Error checking message size for compression", e);
            return false;
        }
    }
    
    /**
     * Check if message type is high priority and should be sent immediately
     */
    private boolean isHighPriorityMessage(String messageType) {
        return "LOCK_CONFLICT".equals(messageType) || 
               "SYSTEM_ALERT".equals(messageType) || 
               "ERROR".equals(messageType);
    }
    
    /**
     * Compress string using GZIP
     */
    private byte[] gzipCompress(String str) throws IOException {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        try (GZIPOutputStream gzipOut = new GZIPOutputStream(baos)) {
            gzipOut.write(str.getBytes(StandardCharsets.UTF_8));
        }
        return baos.toByteArray();
    }
    
    /**
     * Decompress GZIP data (for client-side decompression reference)
     */
    public String gzipDecompress(byte[] compressedData) throws IOException {
        ByteArrayInputStream bais = new ByteArrayInputStream(compressedData);
        StringBuilder sb = new StringBuilder();
        
        try (GZIPInputStream gzipIn = new GZIPInputStream(bais)) {
            byte[] buffer = new byte[1024];
            int len;
            while ((len = gzipIn.read(buffer)) != -1) {
                sb.append(new String(buffer, 0, len, StandardCharsets.UTF_8));
            }
        }
        
        return sb.toString();
    }
    
    /**
     * Generate unique batch ID
     */
    private String generateBatchId() {
        return "batch_" + System.currentTimeMillis() + "_" + Thread.currentThread().getId();
    }
    
    /**
     * Get performance statistics
     */
    public WebSocketStats getStats() {
        return stats;
    }
    
    /**
     * Reset statistics
     */
    public void resetStats() {
        stats.reset();
    }
}

/**
 * Message wrapper for batching
 */
class BatchableMessage {
    private String topic;
    private Object message;
    private String messageType;
    private long timestamp;
    
    // Getters and setters
    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }
    
    public Object getMessage() { return message; }
    public void setMessage(Object message) { this.message = message; }
    
    public String getMessageType() { return messageType; }
    public void setMessageType(String messageType) { this.messageType = messageType; }
    
    public long getTimestamp() { return timestamp; }
    public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
}

/**
 * Batched message container
 */
class BatchedMessage {
    private String batchId;
    private String topic;
    private int messageCount;
    private long timestamp;
    private List<Object> messages;
    private List<String> messageTypes;
    
    // Getters and setters
    public String getBatchId() { return batchId; }
    public void setBatchId(String batchId) { this.batchId = batchId; }
    
    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }
    
    public int getMessageCount() { return messageCount; }
    public void setMessageCount(int messageCount) { this.messageCount = messageCount; }
    
    public long getTimestamp() { return timestamp; }
    public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    
    public List<Object> getMessages() { return messages; }
    public void setMessages(List<Object> messages) { this.messages = messages; }
    
    public List<String> getMessageTypes() { return messageTypes; }
    public void setMessageTypes(List<String> messageTypes) { this.messageTypes = messageTypes; }
}

/**
 * Compressed message container
 */
class CompressedMessage {
    private boolean compressed;
    private String data;
    private String messageType;
    private int originalSize;
    private int compressedSize;
    
    // Getters and setters
    public boolean isCompressed() { return compressed; }
    public void setCompressed(boolean compressed) { this.compressed = compressed; }
    
    public String getData() { return data; }
    public void setData(String data) { this.data = data; }
    
    public String getMessageType() { return messageType; }
    public void setMessageType(String messageType) { this.messageType = messageType; }
    
    public int getOriginalSize() { return originalSize; }
    public void setOriginalSize(int originalSize) { this.originalSize = originalSize; }
    
    public int getCompressedSize() { return compressedSize; }
    public void setCompressedSize(int compressedSize) { this.compressedSize = compressedSize; }
}

/**
 * WebSocket performance statistics
 */
class WebSocketStats {
    private long queuedMessages = 0;
    private long sentMessages = 0;
    private long compressedMessages = 0;
    private long flushedBatches = 0;
    private final List<Integer> batchSizes = new ArrayList<>();
    private final List<Double> compressionRatios = new ArrayList<>();
    
    public synchronized void incrementQueuedMessages() { queuedMessages++; }
    public synchronized void incrementSentMessages() { sentMessages++; }
    public synchronized void incrementCompressedMessages() { compressedMessages++; }
    public synchronized void incrementFlushedBatches() { flushedBatches++; }
    
    public synchronized void addBatchSize(int size) { batchSizes.add(size); }
    public synchronized void addCompressionRatio(double ratio) { compressionRatios.add(ratio); }
    
    public synchronized void reset() {
        queuedMessages = 0;
        sentMessages = 0;
        compressedMessages = 0;
        flushedBatches = 0;
        batchSizes.clear();
        compressionRatios.clear();
    }
    
    // Getters
    public long getQueuedMessages() { return queuedMessages; }
    public long getSentMessages() { return sentMessages; }
    public long getCompressedMessages() { return compressedMessages; }
    public long getFlushedBatches() { return flushedBatches; }
    
    public synchronized double getAverageBatchSize() {
        return batchSizes.isEmpty() ? 0 : batchSizes.stream().mapToInt(Integer::intValue).average().orElse(0);
    }
    
    public synchronized double getAverageCompressionRatio() {
        return compressionRatios.isEmpty() ? 0 : compressionRatios.stream().mapToDouble(Double::doubleValue).average().orElse(0);
    }
}