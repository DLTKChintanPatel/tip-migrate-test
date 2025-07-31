package com.tiptech.tipqaservices.controller;

import com.tiptech.tipqaservices.dto.ConnectionStateDTO;
import com.tiptech.tipqaservices.dto.SyncMessageDTO;
import com.tiptech.tipqaservices.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.annotation.SendToUser;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class RealTimeSyncController {

    @Autowired
    private BroadcastingService broadcastingService;

    @Autowired
    private ConnectionStateService connectionStateService;

    @Autowired
    private MessageOrderingService messageOrderingService;

    @Autowired
    private MessageAckRetryService messageAckRetryService;

    @Autowired
    private ConflictResolutionService conflictResolutionService;

    @Autowired
    private MessageTransformationService transformationService;

    /**
     * Handle incoming sync messages from clients
     */
    @MessageMapping("/sync/message")
    public void handleSyncMessage(@Payload SyncMessageDTO message, 
                                 SimpMessageHeaderAccessor headerAccessor, 
                                 Principal principal) {
        try {
            // Validate message
            if (!transformationService.validateMessage(message)) {
                sendErrorToUser(principal.getName(), "Invalid message format");
                return;
            }

            // Check for duplicates
            if (messageOrderingService.isDuplicate(message)) {
                // Acknowledge duplicate (idempotent operation)
                acknowledgeMessage(message.getMessageId(), getConnectionId(headerAccessor));
                return;
            }

            // Generate sequence number if not present
            if (message.getSequenceNumber() == null) {
                Long sequence = messageOrderingService.generateSequenceNumber(
                    message.getRecordId(), message.getRecordType());
                message.setSequenceNumber(sequence);
            }

            // Validate sequence integrity
            if (!messageOrderingService.validateSequenceIntegrity(message)) {
                // Handle out-of-order message
                messageOrderingService.bufferOutOfOrderMessage(message);
                return;
            }

            // Process based on operation type
            switch (message.getOperation()) {
                case LOCK_ACQUIRE:
                    handleLockAcquire(message, headerAccessor);
                    break;
                case LOCK_RELEASE:
                    handleLockRelease(message, headerAccessor);
                    break;
                case RECORD_UPDATE:
                    handleRecordUpdate(message, headerAccessor);
                    break;
                case HEARTBEAT:
                    handleHeartbeat(message, headerAccessor);
                    break;
                case SESSION_START:
                    handleSessionStart(message, headerAccessor);
                    break;
                case SESSION_END:
                    handleSessionEnd(message, headerAccessor);
                    break;
                default:
                    handleGenericMessage(message, headerAccessor);
            }

            // Mark message as processed
            messageOrderingService.markMessageProcessed(message);

            // Check for buffered messages that can now be processed
            List<SyncMessageDTO> processableMessages = messageOrderingService
                .getProcessableBufferedMessages(message.getRecordId(), message.getRecordType());
            
            for (SyncMessageDTO bufferedMessage : processableMessages) {
                handleSyncMessage(bufferedMessage, headerAccessor, principal);
            }

        } catch (Exception e) {
            sendErrorToUser(principal.getName(), "Failed to process sync message: " + e.getMessage());
        }
    }

    /**
     * Handle message acknowledgments from clients
     */
    @MessageMapping("/acknowledge")
    public void handleAcknowledgment(@Payload Map<String, String> ackData) {
        String messageId = ackData.get("messageId");
        String connectionId = ackData.get("connectionId");
        
        if (messageId != null && connectionId != null) {
            messageAckRetryService.acknowledgeMessage(messageId, connectionId);
        }
    }

    /**
     * Handle subscription requests
     */
    @MessageMapping("/subscribe")
    public void handleSubscription(@Payload Map<String, String> subscriptionData,
                                  SimpMessageHeaderAccessor headerAccessor) {
        String recordId = subscriptionData.get("recordId");
        String recordType = subscriptionData.get("recordType");
        String connectionId = getConnectionId(headerAccessor);
        
        if (recordId != null && recordType != null && connectionId != null) {
            String channel = "sync_" + recordType + "_" + recordId;
            connectionStateService.subscribeToChannel(connectionId, channel);
            broadcastingService.subscribeToRedisChannel(channel);
        }
    }

    /**
     * Handle unsubscription requests
     */
    @MessageMapping("/unsubscribe")
    public void handleUnsubscription(@Payload Map<String, String> subscriptionData,
                                    SimpMessageHeaderAccessor headerAccessor) {
        String recordId = subscriptionData.get("recordId");
        String recordType = subscriptionData.get("recordType");
        String connectionId = getConnectionId(headerAccessor);
        
        if (recordId != null && recordType != null && connectionId != null) {
            String channel = "sync_" + recordType + "_" + recordId;
            connectionStateService.unsubscribeFromChannel(connectionId, channel);
        }
    }

    // REST endpoints for monitoring and management
    @GetMapping("/api/sync/status")
    @ResponseBody
    public Map<String, Object> getSyncStatus() {
        Map<String, Object> status = new HashMap<>();
        
        List<ConnectionStateDTO> activeConnections = connectionStateService.getAllActiveConnections();
        status.put("activeConnections", activeConnections.size());
        status.put("serverLoadDistribution", connectionStateService.getServerLoadDistribution());
        status.put("deliveryStats", messageAckRetryService.getDeliveryStats());
        status.put("conflictStats", conflictResolutionService.getConflictStatistics());
        
        return status;
    }

    @GetMapping("/api/sync/connections/{userId}")
    @ResponseBody
    public List<ConnectionStateDTO> getUserConnections(@PathVariable String userId) {
        return connectionStateService.getUserConnections(userId);
    }

    @PostMapping("/api/sync/broadcast")
    @ResponseBody
    public Map<String, String> broadcastMessage(@RequestBody SyncMessageDTO message) {
        broadcastingService.broadcastToAll(message);
        
        Map<String, String> response = new HashMap<>();
        response.put("status", "success");
        response.put("messageId", message.getMessageId());
        
        return response;
    }

    // Private helper methods
    private void handleLockAcquire(SyncMessageDTO message, SimpMessageHeaderAccessor headerAccessor) {
        String connectionId = getConnectionId(headerAccessor);
        
        // Check if record is already locked
        List<ConnectionStateDTO> lockHolders = connectionStateService
            .getRecordLockHolders(message.getRecordId(), message.getRecordType());
        
        if (!lockHolders.isEmpty()) {
            // Send lock conflict notification
            sendLockConflictToUser(headerAccessor.getUser().getName(), message, lockHolders);
            return;
        }
        
        // Acquire lock
        connectionStateService.addRecordLock(connectionId, message.getRecordId(), 
            message.getRecordType(), ConnectionStateDTO.RecordLockInfo.LockType.WRITE);
        
        // Broadcast lock acquisition
        broadcastingService.broadcastRecordLock(message.getRecordId(), message.getRecordType(), 
            message.getUserId(), "WRITE");
        
        // Send confirmation to user
        sendLockConfirmationToUser(headerAccessor.getUser().getName(), message);
    }

    private void handleLockRelease(SyncMessageDTO message, SimpMessageHeaderAccessor headerAccessor) {
        String connectionId = getConnectionId(headerAccessor);
        
        // Release lock
        connectionStateService.removeRecordLock(connectionId, message.getRecordId(), message.getRecordType());
        
        // Broadcast lock release
        broadcastingService.broadcastRecordUnlock(message.getRecordId(), message.getRecordType(), 
            message.getUserId());
    }

    private void handleRecordUpdate(SyncMessageDTO message, SimpMessageHeaderAccessor headerAccessor) {
        // Check for conflicts
        // This is a simplified conflict detection - in practice, you'd get the current record version
        if (message.getVersion() != null && message.getPreviousVersion() != null) {
            // Simulate getting current version from database
            Long currentVersion = getCurrentRecordVersion(message.getRecordId(), message.getRecordType());
            
            if (!message.getPreviousVersion().equals(currentVersion)) {
                // Version conflict detected
                handleVersionConflict(message, currentVersion, headerAccessor);
                return;
            }
        }
        
        // No conflict, proceed with update
        message.setVersion((message.getVersion() != null ? message.getVersion() : 0) + 1);
        
        // Broadcast update to all interested parties
        broadcastingService.broadcastRecordUpdate(message);
        
        // Send confirmation to user
        sendUpdateConfirmationToUser(headerAccessor.getUser().getName(), message);
    }

    private void handleVersionConflict(SyncMessageDTO message, Long currentVersion, 
                                     SimpMessageHeaderAccessor headerAccessor) {
        // Create a dummy current message for conflict resolution
        SyncMessageDTO currentMessage = new SyncMessageDTO();
        currentMessage.setRecordId(message.getRecordId());
        currentMessage.setRecordType(message.getRecordType());
        currentMessage.setVersion(currentVersion);
        
        // Detect conflict details
        ConflictResolutionService.ConflictDetectionResult conflict = 
            conflictResolutionService.detectConflict(message, currentMessage);
        
        if (conflict.isHasConflict()) {
            // Try to auto-resolve
            if (conflictResolutionService.canAutoResolve(conflict)) {
                ConflictResolutionService.ConflictResolutionResult resolution = 
                    conflictResolutionService.resolveConflict(message, currentMessage, 
                        message.getConflictResolutionStrategy());
                
                if (resolution.isResolved()) {
                    // Broadcast resolved message
                    broadcastingService.broadcastRecordUpdate(resolution.getResolvedMessage());
                    sendUpdateConfirmationToUser(headerAccessor.getUser().getName(), resolution.getResolvedMessage());
                } else {
                    sendConflictToUser(headerAccessor.getUser().getName(), conflict);
                }
            } else {
                // Requires user intervention
                sendConflictToUser(headerAccessor.getUser().getName(), conflict);
            }
        }
    }

    private void handleHeartbeat(SyncMessageDTO message, SimpMessageHeaderAccessor headerAccessor) {
        String connectionId = getConnectionId(headerAccessor);
        connectionStateService.updateHeartbeat(connectionId);
    }

    private void handleSessionStart(SyncMessageDTO message, SimpMessageHeaderAccessor headerAccessor) {
        // Register connection
        ConnectionStateDTO connectionState = new ConnectionStateDTO();
        connectionState.setConnectionId(getConnectionId(headerAccessor));
        connectionState.setUserId(message.getUserId());
        connectionState.setSessionId(message.getSessionId());
        
        connectionStateService.registerConnection(connectionState);
    }

    private void handleSessionEnd(SyncMessageDTO message, SimpMessageHeaderAccessor headerAccessor) {
        String connectionId = getConnectionId(headerAccessor);
        connectionStateService.removeConnection(connectionId);
    }

    private void handleGenericMessage(SyncMessageDTO message, SimpMessageHeaderAccessor headerAccessor) {
        // Default handling - broadcast to record channel
        String channel = message.getChannelName();
        broadcastingService.broadcastToChannel(message, channel);
    }

    @SendToUser("/queue/sync/error")
    private void sendErrorToUser(String userId, String errorMessage) {
        Map<String, Object> error = new HashMap<>();
        error.put("type", "error");
        error.put("message", errorMessage);
        error.put("timestamp", LocalDateTime.now());
    }

    @SendToUser("/queue/sync/lock-conflict")
    private void sendLockConflictToUser(String userId, SyncMessageDTO message, 
                                       List<ConnectionStateDTO> lockHolders) {
        Map<String, Object> conflict = new HashMap<>();
        conflict.put("type", "lock-conflict");
        conflict.put("recordId", message.getRecordId());
        conflict.put("recordType", message.getRecordType());
        conflict.put("lockHolders", lockHolders);
        conflict.put("timestamp", LocalDateTime.now());
    }

    @SendToUser("/queue/sync/lock-confirmation")
    private void sendLockConfirmationToUser(String userId, SyncMessageDTO message) {
        Map<String, Object> confirmation = new HashMap<>();
        confirmation.put("type", "lock-acquired");
        confirmation.put("recordId", message.getRecordId());
        confirmation.put("recordType", message.getRecordType());
        confirmation.put("timestamp", LocalDateTime.now());
    }

    @SendToUser("/queue/sync/update-confirmation")
    private void sendUpdateConfirmationToUser(String userId, SyncMessageDTO message) {
        Map<String, Object> confirmation = new HashMap<>();
        confirmation.put("type", "update-confirmed");
        confirmation.put("recordId", message.getRecordId());
        confirmation.put("recordType", message.getRecordType());
        confirmation.put("version", message.getVersion());
        confirmation.put("timestamp", LocalDateTime.now());
    }

    @SendToUser("/queue/sync/conflict")
    private void sendConflictToUser(String userId, ConflictResolutionService.ConflictDetectionResult conflict) {
        Map<String, Object> conflictMessage = new HashMap<>();
        conflictMessage.put("type", "conflict-detected");
        conflictMessage.put("conflict", conflict);
        conflictMessage.put("options", conflictResolutionService.generateResolutionOptions(
            conflict.getMessage1(), conflict.getMessage2()));
        conflictMessage.put("timestamp", LocalDateTime.now());
    }

    private void acknowledgeMessage(String messageId, String connectionId) {
        messageAckRetryService.acknowledgeMessage(messageId, connectionId);
    }

    private String getConnectionId(SimpMessageHeaderAccessor headerAccessor) {
        return (String) headerAccessor.getSessionAttributes().get("connectionId");
    }

    private Long getCurrentRecordVersion(String recordId, String recordType) {
        // This would typically query the database to get the current version
        // For now, return a dummy version
        return 1L;
    }
}