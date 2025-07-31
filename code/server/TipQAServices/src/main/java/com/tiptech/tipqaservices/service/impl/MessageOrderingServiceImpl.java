package com.tiptech.tipqaservices.service.impl;

import com.tiptech.tipqaservices.dto.SyncMessageDTO;
import com.tiptech.tipqaservices.service.MessageOrderingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

@Service
public class MessageOrderingServiceImpl implements MessageOrderingService {

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    private static final String SEQUENCE_KEY_PREFIX = "sequence:";
    private static final String PROCESSED_KEY_PREFIX = "processed:";
    private static final String BUFFER_KEY_PREFIX = "buffer:";
    private static final int CLEANUP_BATCH_SIZE = 1000;
    private static final int MESSAGE_TTL_HOURS = 24;

    // In-memory cache for frequently accessed sequences
    private final Map<String, Long> sequenceCache = new ConcurrentHashMap<>();
    private final Map<String, Set<String>> processedCache = new ConcurrentHashMap<>();

    @Override
    public Long generateSequenceNumber(String recordId, String recordType) {
        String key = getSequenceKey(recordId, recordType);
        Long sequence = redisTemplate.opsForValue().increment(key);
        
        // Update cache
        sequenceCache.put(key, sequence);
        
        return sequence;
    }

    @Override
    public List<SyncMessageDTO> orderMessages(List<SyncMessageDTO> messages) {
        if (messages == null || messages.isEmpty()) {
            return new ArrayList<>();
        }

        return messages.stream()
                .sorted((m1, m2) -> {
                    // Primary sort by sequence number
                    int sequenceCompare = Long.compare(
                        m1.getSequenceNumber() != null ? m1.getSequenceNumber() : 0,
                        m2.getSequenceNumber() != null ? m2.getSequenceNumber() : 0
                    );
                    
                    if (sequenceCompare != 0) {
                        return sequenceCompare;
                    }
                    
                    // Secondary sort by timestamp
                    if (m1.getTimestamp() != null && m2.getTimestamp() != null) {
                        return m1.getTimestamp().compareTo(m2.getTimestamp());
                    }
                    
                    // Tertiary sort by message ID for consistency
                    return m1.getMessageId().compareTo(m2.getMessageId());
                })
                .collect(Collectors.toList());
    }

    @Override
    public boolean isDuplicate(SyncMessageDTO message) {
        String processedKey = getProcessedKey(message.getRecordId(), message.getRecordType());
        String messageId = message.getMessageId();
        
        // Check cache first
        Set<String> processedMessages = processedCache.get(processedKey);
        if (processedMessages != null && processedMessages.contains(messageId)) {
            return true;
        }
        
        // Check Redis
        Boolean exists = redisTemplate.opsForSet().isMember(processedKey, messageId);
        return Boolean.TRUE.equals(exists);
    }

    @Override
    public void markMessageProcessed(SyncMessageDTO message) {
        String processedKey = getProcessedKey(message.getRecordId(), message.getRecordType());
        String messageId = message.getMessageId();
        
        // Add to Redis with TTL
        redisTemplate.opsForSet().add(processedKey, messageId);
        redisTemplate.expire(processedKey, MESSAGE_TTL_HOURS, TimeUnit.HOURS);
        
        // Update cache
        processedCache.computeIfAbsent(processedKey, k -> ConcurrentHashMap.newKeySet()).add(messageId);
    }

    @Override
    public Long getNextExpectedSequence(String recordId, String recordType) {
        String key = getSequenceKey(recordId, recordType);
        
        // Check cache first
        Long cached = sequenceCache.get(key);
        if (cached != null) {
            return cached + 1;
        }
        
        // Get from Redis
        Object value = redisTemplate.opsForValue().get(key);
        Long current = value != null ? ((Number) value).longValue() : 0L;
        
        // Update cache
        sequenceCache.put(key, current);
        
        return current + 1;
    }

    @Override
    public void bufferOutOfOrderMessage(SyncMessageDTO message) {
        String bufferKey = getBufferKey(message.getRecordId(), message.getRecordType());
        
        // Store message with score as sequence number for sorted set
        double score = message.getSequenceNumber() != null ? message.getSequenceNumber().doubleValue() : 0.0;
        
        try {
            String serializedMessage = serializeMessage(message);
            redisTemplate.opsForZSet().add(bufferKey, serializedMessage, score);
            redisTemplate.expire(bufferKey, MESSAGE_TTL_HOURS, TimeUnit.HOURS);
        } catch (Exception e) {
            throw new RuntimeException("Failed to buffer out-of-order message", e);
        }
    }

    @Override
    public List<SyncMessageDTO> getProcessableBufferedMessages(String recordId, String recordType) {
        String bufferKey = getBufferKey(recordId, recordType);
        Long nextExpected = getNextExpectedSequence(recordId, recordType);
        
        // Get messages with sequence <= next expected
        Set<Object> bufferedMessages = redisTemplate.opsForZSet().rangeByScore(bufferKey, 0, nextExpected);
        
        List<SyncMessageDTO> processable = new ArrayList<>();
        for (Object serializedMessage : bufferedMessages) {
            try {
                SyncMessageDTO message = deserializeMessage((String) serializedMessage);
                processable.add(message);
                
                // Remove from buffer
                redisTemplate.opsForZSet().remove(bufferKey, serializedMessage);
            } catch (Exception e) {
                // Log error and continue with other messages
                System.err.println("Failed to deserialize buffered message: " + e.getMessage());
            }
        }
        
        return orderMessages(processable);
    }

    @Override
    public void cleanupOldRecords() {
        // This would typically be run as a scheduled task
        String pattern = PROCESSED_KEY_PREFIX + "*";
        Set<String> keys = redisTemplate.keys(pattern);
        
        if (keys != null && !keys.isEmpty()) {
            List<String> keyList = new ArrayList<>(keys);
            
            // Process in batches to avoid blocking Redis
            for (int i = 0; i < keyList.size(); i += CLEANUP_BATCH_SIZE) {
                int end = Math.min(i + CLEANUP_BATCH_SIZE, keyList.size());
                List<String> batch = keyList.subList(i, end);
                
                for (String key : batch) {
                    // Check if key has expired naturally, if not, force expire old entries
                    Long ttl = redisTemplate.getExpire(key);
                    if (ttl != null && ttl > MESSAGE_TTL_HOURS * 3600) {
                        redisTemplate.expire(key, MESSAGE_TTL_HOURS, TimeUnit.HOURS);
                    }
                }
            }
        }
        
        // Clear cache entries older than TTL
        sequenceCache.clear(); // Simple approach - could be more sophisticated
        processedCache.clear();
    }

    @Override
    public boolean validateSequenceIntegrity(SyncMessageDTO message) {
        if (message.getSequenceNumber() == null) {
            return false;
        }
        
        Long expected = getNextExpectedSequence(message.getRecordId(), message.getRecordType());
        Long actual = message.getSequenceNumber();
        
        // Allow current or future sequences
        return actual >= expected;
    }

    @Override
    public void handleSequenceGap(String recordId, String recordType, Long expectedSequence, Long actualSequence) {
        // Log the gap for monitoring
        System.out.println(String.format(
            "Sequence gap detected for record %s:%s. Expected: %d, Actual: %d",
            recordType, recordId, expectedSequence, actualSequence
        ));
        
        // Could implement gap recovery logic here
        // For now, we'll update the sequence to the actual value
        String key = getSequenceKey(recordId, recordType);
        redisTemplate.opsForValue().set(key, actualSequence);
        sequenceCache.put(key, actualSequence);
    }

    private String getSequenceKey(String recordId, String recordType) {
        return SEQUENCE_KEY_PREFIX + recordType + ":" + recordId;
    }

    private String getProcessedKey(String recordId, String recordType) {
        return PROCESSED_KEY_PREFIX + recordType + ":" + recordId;
    }

    private String getBufferKey(String recordId, String recordType) {
        return BUFFER_KEY_PREFIX + recordType + ":" + recordId;
    }

    private String serializeMessage(SyncMessageDTO message) {
        // Simple JSON serialization - in production, use proper ObjectMapper
        try {
            return message.toString(); // Placeholder - should use proper JSON serialization
        } catch (Exception e) {
            throw new RuntimeException("Failed to serialize message", e);
        }
    }

    private SyncMessageDTO deserializeMessage(String json) {
        // Simple JSON deserialization - in production, use proper ObjectMapper
        try {
            // Placeholder - should use proper JSON deserialization
            return new SyncMessageDTO(); // This would normally parse the JSON
        } catch (Exception e) {
            throw new RuntimeException("Failed to deserialize message", e);
        }
    }
}