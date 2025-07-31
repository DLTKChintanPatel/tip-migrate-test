package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.ConnectionStateDTO;
import com.tiptech.tipqaservices.dto.SyncMessageDTO;
import com.tiptech.tipqaservices.service.impl.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.test.context.junit.jupiter.SpringJUnitExtension;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(SpringJUnitExtension.class)
@SpringBootTest
public class RealTimeSyncIntegrationTest {

    @Autowired
    private MessageTransformationService transformationService;

    @Autowired
    private MessageOrderingService orderingService;

    @Autowired
    private ConnectionStateService connectionStateService;

    @Autowired
    private BroadcastingService broadcastingService;

    @Autowired
    private MessageAckRetryService ackRetryService;

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    private SyncMessageDTO createTestMessage(String recordId, String recordType, String userId) {
        SyncMessageDTO message = new SyncMessageDTO();
        message.setRecordId(recordId);
        message.setRecordType(recordType);
        message.setUserId(userId);
        message.setSessionId("test-session-" + UUID.randomUUID().toString());
        message.setOperation(SyncMessageDTO.SyncOperation.RECORD_UPDATE);
        message.setTimestamp(LocalDateTime.now());
        
        Map<String, Object> data = new HashMap<>();
        data.put("field1", "value1");
        data.put("field2", "value2");
        message.setData(data);
        
        return message;
    }

    private ConnectionStateDTO createTestConnection(String userId) {
        ConnectionStateDTO connection = new ConnectionStateDTO();
        connection.setConnectionId("conn-" + UUID.randomUUID().toString());
        connection.setUserId(userId);
        connection.setSessionId("session-" + UUID.randomUUID().toString());
        connection.setStatus(ConnectionStateDTO.ConnectionStatus.CONNECTED);
        return connection;
    }

    @BeforeEach
    public void setUp() {
        // Clean up Redis for each test
        Set<String> keys = redisTemplate.keys("*");
        if (keys != null && !keys.isEmpty()) {
            redisTemplate.delete(keys);
        }
    }

    @Test
    public void testMessageTransformationRoundTrip() {
        // Test message transformation to Redis and back
        SyncMessageDTO originalMessage = createTestMessage("record1", "NC", "user1");
        
        // Transform to Redis format
        String redisMessage = transformationService.transformWebSocketToRedis(originalMessage);
        assertNotNull(redisMessage);
        
        // Transform back to WebSocket format
        SyncMessageDTO transformedMessage = transformationService.transformRedisToWebSocket(redisMessage);
        
        // Verify integrity
        assertEquals(originalMessage.getRecordId(), transformedMessage.getRecordId());
        assertEquals(originalMessage.getRecordType(), transformedMessage.getRecordType());
        assertEquals(originalMessage.getUserId(), transformedMessage.getUserId());
        assertEquals(originalMessage.getOperation(), transformedMessage.getOperation());
        assertNotNull(transformedMessage.getChecksum());
    }

    @Test
    public void testMessageOrdering() {
        String recordId = "record1";
        String recordType = "NC";
        
        // Generate sequence numbers
        Long seq1 = orderingService.generateSequenceNumber(recordId, recordType);
        Long seq2 = orderingService.generateSequenceNumber(recordId, recordType);
        Long seq3 = orderingService.generateSequenceNumber(recordId, recordType);
        
        // Verify sequences are increasing
        assertTrue(seq2 > seq1);
        assertTrue(seq3 > seq2);
        
        // Create messages with sequences
        SyncMessageDTO msg1 = createTestMessage(recordId, recordType, "user1");
        msg1.setSequenceNumber(seq1);
        
        SyncMessageDTO msg2 = createTestMessage(recordId, recordType, "user1");
        msg2.setSequenceNumber(seq2);
        
        SyncMessageDTO msg3 = createTestMessage(recordId, recordType, "user1");
        msg3.setSequenceNumber(seq3);
        
        // Test ordering with shuffled list
        List<SyncMessageDTO> messages = Arrays.asList(msg3, msg1, msg2);
        List<SyncMessageDTO> orderedMessages = orderingService.orderMessages(messages);
        
        assertEquals(seq1, orderedMessages.get(0).getSequenceNumber());
        assertEquals(seq2, orderedMessages.get(1).getSequenceNumber());
        assertEquals(seq3, orderedMessages.get(2).getSequenceNumber());
    }

    @Test
    public void testDuplicateDetection() {
        SyncMessageDTO message = createTestMessage("record1", "NC", "user1");
        
        // First message should not be duplicate
        assertFalse(orderingService.isDuplicate(message));
        
        // Mark as processed
        orderingService.markMessageProcessed(message);
        
        // Same message should now be duplicate
        assertTrue(orderingService.isDuplicate(message));
    }

    @Test
    public void testConnectionStateManagement() {
        ConnectionStateDTO connection = createTestConnection("user1");
        
        // Register connection
        connectionStateService.registerConnection(connection);
        
        // Verify connection exists
        ConnectionStateDTO retrieved = connectionStateService.getConnectionState(connection.getConnectionId());
        assertNotNull(retrieved);
        assertEquals(connection.getUserId(), retrieved.getUserId());
        assertEquals(ConnectionStateDTO.ConnectionStatus.CONNECTED, retrieved.getStatus());
        
        // Update heartbeat
        connectionStateService.updateHeartbeat(connection.getConnectionId());
        
        // Verify heartbeat updated
        ConnectionStateDTO updated = connectionStateService.getConnectionState(connection.getConnectionId());
        assertTrue(updated.getLastHeartbeat().isAfter(connection.getLastHeartbeat()));
        
        // Remove connection
        connectionStateService.removeConnection(connection.getConnectionId());
        
        // Verify connection removed
        ConnectionStateDTO removed = connectionStateService.getConnectionState(connection.getConnectionId());
        assertNull(removed);
    }

    @Test
    public void testRecordLocking() {
        ConnectionStateDTO connection = createTestConnection("user1");
        connectionStateService.registerConnection(connection);
        
        String recordId = "record1";
        String recordType = "NC";
        
        // Add record lock
        connectionStateService.addRecordLock(connection.getConnectionId(), recordId, recordType, 
                                           ConnectionStateDTO.RecordLockInfo.LockType.WRITE);
        
        // Verify lock exists
        List<ConnectionStateDTO> lockHolders = connectionStateService.getRecordLockHolders(recordId, recordType);
        assertEquals(1, lockHolders.size());
        assertEquals(connection.getConnectionId(), lockHolders.get(0).getConnectionId());
        
        // Remove lock
        connectionStateService.removeRecordLock(connection.getConnectionId(), recordId, recordType);
        
        // Verify lock removed
        List<ConnectionStateDTO> noLockHolders = connectionStateService.getRecordLockHolders(recordId, recordType);
        assertTrue(noLockHolders.isEmpty());
    }

    @Test
    public void testConcurrentMessageProcessing() throws InterruptedException {
        int numberOfThreads = 10;
        int messagesPerThread = 100;
        ExecutorService executor = Executors.newFixedThreadPool(numberOfThreads);
        CountDownLatch latch = new CountDownLatch(numberOfThreads);
        
        String recordId = "record1";
        String recordType = "NC";
        
        List<Exception> exceptions = Collections.synchronizedList(new ArrayList<>());
        
        for (int i = 0; i < numberOfThreads; i++) {
            final int threadId = i;
            executor.submit(() -> {
                try {
                    for (int j = 0; j < messagesPerThread; j++) {
                        SyncMessageDTO message = createTestMessage(recordId, recordType, "user" + threadId);
                        
                        // Generate sequence number
                        Long sequence = orderingService.generateSequenceNumber(recordId, recordType);
                        message.setSequenceNumber(sequence);
                        
                        // Mark as processed
                        orderingService.markMessageProcessed(message);
                        
                        // Verify not duplicate
                        assertFalse(orderingService.isDuplicate(message));
                    }
                } catch (Exception e) {
                    exceptions.add(e);
                } finally {
                    latch.countDown();
                }
            });
        }
        
        assertTrue(latch.await(30, TimeUnit.SECONDS));
        
        if (!exceptions.isEmpty()) {
            throw new RuntimeException("Concurrent processing failed", exceptions.get(0));
        }
        
        // Verify final sequence number
        Long finalSequence = orderingService.getNextExpectedSequence(recordId, recordType);
        assertEquals(numberOfThreads * messagesPerThread + 1, finalSequence.longValue());
    }

    @Test
    public void testMessageAcknowledgmentAndRetry() throws InterruptedException {
        SyncMessageDTO message = createTestMessage("record1", "NC", "user1");
        ConnectionStateDTO connection = createTestConnection("user1");
        connectionStateService.registerConnection(connection);
        
        // Send message with tracking
        ackRetryService.sendMessageWithTracking(message, connection.getConnectionId());
        
        // Verify message is in pending acknowledgments
        List<SyncMessageDTO> pending = ackRetryService.getPendingAcknowledgments(connection.getConnectionId());
        assertEquals(1, pending.size());
        
        // Acknowledge message
        ackRetryService.acknowledgeMessage(message.getMessageId(), connection.getConnectionId());
        
        // Verify message removed from pending
        List<SyncMessageDTO> noPending = ackRetryService.getPendingAcknowledgments(connection.getConnectionId());
        assertTrue(noPending.isEmpty());
        
        // Verify delivery stats updated
        MessageAckRetryService.DeliveryStats stats = ackRetryService.getDeliveryStats();
        assertTrue(stats.getTotalSent() > 0);
        assertTrue(stats.getTotalAcknowledged() > 0);
    }

    @Test
    public void testBroadcasting() {
        // Create multiple connections
        ConnectionStateDTO conn1 = createTestConnection("user1");
        ConnectionStateDTO conn2 = createTestConnection("user2");
        connectionStateService.registerConnection(conn1);
        connectionStateService.registerConnection(conn2);
        
        // Subscribe to channel
        String channel = "sync_NC_record1";
        connectionStateService.subscribeToChannel(conn1.getConnectionId(), channel);
        connectionStateService.subscribeToChannel(conn2.getConnectionId(), channel);
        
        // Verify subscribers
        List<ConnectionStateDTO> subscribers = connectionStateService.getChannelSubscribers(channel);
        assertEquals(2, subscribers.size());
        
        // Create and broadcast message
        SyncMessageDTO message = createTestMessage("record1", "NC", "user1");
        
        // This would normally trigger WebSocket sending in real environment
        broadcastingService.broadcastToChannel(message, channel);
        
        // Verify Redis pub/sub occurred (in integration environment)
        // This is tested by verifying the message was published to Redis
        // In a full integration test, you would verify WebSocket messages were sent
    }

    @Test
    public void testOutOfOrderMessageBuffering() {
        String recordId = "record1";
        String recordType = "NC";
        
        // Generate sequences
        Long seq1 = orderingService.generateSequenceNumber(recordId, recordType);
        Long seq2 = orderingService.generateSequenceNumber(recordId, recordType);
        Long seq3 = orderingService.generateSequenceNumber(recordId, recordType);
        
        // Create messages
        SyncMessageDTO msg1 = createTestMessage(recordId, recordType, "user1");
        msg1.setSequenceNumber(seq1);
        
        SyncMessageDTO msg2 = createTestMessage(recordId, recordType, "user1");
        msg2.setSequenceNumber(seq2);
        
        SyncMessageDTO msg3 = createTestMessage(recordId, recordType, "user1");
        msg3.setSequenceNumber(seq3);
        
        // Process msg1 first
        orderingService.markMessageProcessed(msg1);
        
        // Buffer msg3 (out of order)
        orderingService.bufferOutOfOrderMessage(msg3);
        
        // Verify msg3 is not processable yet
        List<SyncMessageDTO> processable1 = orderingService.getProcessableBufferedMessages(recordId, recordType);
        assertTrue(processable1.isEmpty());
        
        // Process msg2
        orderingService.markMessageProcessed(msg2);
        
        // Now msg3 should be processable
        List<SyncMessageDTO> processable2 = orderingService.getProcessableBufferedMessages(recordId, recordType);
        assertEquals(1, processable2.size());
        assertEquals(seq3, processable2.get(0).getSequenceNumber());
    }

    @Test
    public void testConnectionRecoveryAfterRestart() {
        String serverId = "server1";
        
        // Create connections
        ConnectionStateDTO conn1 = createTestConnection("user1");
        ConnectionStateDTO conn2 = createTestConnection("user2");
        
        // Set server ID
        conn1.setServerId(serverId);
        conn2.setServerId(serverId);
        
        connectionStateService.registerConnection(conn1);
        connectionStateService.registerConnection(conn2);
        
        // Simulate server restart recovery
        connectionStateService.recoverConnectionsAfterRestart(serverId);
        
        // Verify connections are marked as reconnecting
        ConnectionStateDTO recovered1 = connectionStateService.getConnectionState(conn1.getConnectionId());
        ConnectionStateDTO recovered2 = connectionStateService.getConnectionState(conn2.getConnectionId());
        
        assertEquals(ConnectionStateDTO.ConnectionStatus.RECONNECTING, recovered1.getStatus());
        assertEquals(ConnectionStateDTO.ConnectionStatus.RECONNECTING, recovered2.getStatus());
    }

    @Test
    public void testLoadDistribution() {
        String server1 = "server1";
        String server2 = "server2";
        
        // Create connections on different servers
        for (int i = 0; i < 5; i++) {
            ConnectionStateDTO conn = createTestConnection("user" + i);
            conn.setServerId(server1);
            connectionStateService.registerConnection(conn);
        }
        
        for (int i = 5; i < 8; i++) {
            ConnectionStateDTO conn = createTestConnection("user" + i);
            conn.setServerId(server2);
            connectionStateService.registerConnection(conn);
        }
        
        // Get load distribution
        Map<String, Integer> distribution = connectionStateService.getServerLoadDistribution();
        
        assertEquals(5, distribution.get(server1).intValue());
        assertEquals(3, distribution.get(server2).intValue());
    }

    @Test
    public void testVersionConsistencyAndConflicts() {
        // This test would be expanded with actual conflict resolution service
        SyncMessageDTO msg1 = createTestMessage("record1", "NC", "user1");
        msg1.setVersion(1L);
        msg1.setPreviousVersion(0L);
        
        SyncMessageDTO msg2 = createTestMessage("record1", "NC", "user2");
        msg2.setVersion(1L);
        msg2.setPreviousVersion(0L);
        
        // Both messages have same previous version - conflict!
        // In a real test, this would trigger conflict resolution
        assertEquals(msg1.getPreviousVersion(), msg2.getPreviousVersion());
        assertNotEquals(msg1.getUserId(), msg2.getUserId());
    }
}