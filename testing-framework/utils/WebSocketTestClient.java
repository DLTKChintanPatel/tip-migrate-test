package com.tiptech.integrationtest.utils;

import org.springframework.messaging.converter.MappingJackson2MessageConverter;
import org.springframework.messaging.simp.stomp.*;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.messaging.simp.stomp.StompSession;
import org.springframework.messaging.simp.stomp.StompHeaders;
import org.springframework.web.socket.messaging.WebSocketStompClient;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicReference;
import java.util.function.Consumer;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * WebSocket test client for simulating user interactions with the TIP system
 * Provides methods for lock operations, data saving, and real-time communication testing
 */
public class WebSocketTestClient {
    
    private final String userId;
    private final int serverId;
    private StompSession stompSession;
    private WebSocketStompClient stompClient;
    private final AtomicBoolean connected = new AtomicBoolean(false);
    private final Map<String, Object> sessionData = new ConcurrentHashMap<>();
    private boolean transactionActive = false;
    private int networkDelayMs = 0;

    public WebSocketTestClient(String userId) {
        this(userId, 0);
    }

    public WebSocketTestClient(String userId, int serverId) {
        this.userId = userId;
        this.serverId = serverId;
        initializeConnection();
    }

    private void initializeConnection() {
        try {
            stompClient = new WebSocketStompClient(new StandardWebSocketClient());
            stompClient.setMessageConverter(new MappingJackson2MessageConverter());
            
            String serverUrl = "ws://localhost:" + (8080 + serverId) + "/websocket";
            
            CountDownLatch connectionLatch = new CountDownLatch(1);
            AtomicReference<Exception> connectionError = new AtomicReference<>();
            
            StompSessionHandler sessionHandler = new StompSessionHandlerAdapter() {
                @Override
                public void afterConnected(StompSession session, StompHeaders connectedHeaders) {
                    connected.set(true);
                    connectionLatch.countDown();
                }
                
                @Override
                public void handleException(StompSession session, StompCommand command, 
                                          StompHeaders headers, byte[] payload, Throwable exception) {
                    connectionError.set(new RuntimeException("WebSocket error", exception));
                    connectionLatch.countDown();
                }
            };
            
            stompSession = stompClient.connect(serverUrl, sessionHandler).get(10, TimeUnit.SECONDS);
            
            if (!connectionLatch.await(5, TimeUnit.SECONDS)) {
                throw new RuntimeException("Failed to establish WebSocket connection within timeout");
            }
            
            if (connectionError.get() != null) {
                throw connectionError.get();
            }
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to initialize WebSocket connection for user " + userId, e);
        }
    }

    /**
     * Request lock on an NC record
     */
    public boolean requestNCLock(String ncId) {
        try {
            simulateNetworkDelayIfSet();
            
            CountDownLatch responseLatch = new CountDownLatch(1);
            AtomicBoolean lockAcquired = new AtomicBoolean(false);
            
            // Subscribe to lock response
            stompSession.subscribe("/user/" + userId + "/queue/lock-response", new StompFrameHandler() {
                @Override
                public Type getPayloadType(StompHeaders headers) {
                    return LockResponse.class;
                }
                
                @Override
                public void handleFrame(StompHeaders headers, Object payload) {
                    LockResponse response = (LockResponse) payload;
                    lockAcquired.set(response.isSuccess());
                    sessionData.put("lock_" + ncId, response.isSuccess());
                    responseLatch.countDown();
                }
            });
            
            // Send lock request
            LockRequest lockRequest = new LockRequest(ncId, userId, System.currentTimeMillis());
            stompSession.send("/app/request-lock", lockRequest);
            
            boolean responseReceived = responseLatch.await(10, TimeUnit.SECONDS);
            if (!responseReceived) {
                throw new RuntimeException("Lock request timeout for NC: " + ncId);
            }
            
            return lockAcquired.get();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to request lock for NC " + ncId, e);
        }
    }

    /**
     * Release lock on an NC record
     */
    public boolean releaseNCLock(String ncId) {
        try {
            simulateNetworkDelayIfSet();
            
            CountDownLatch responseLatch = new CountDownLatch(1);
            AtomicBoolean lockReleased = new AtomicBoolean(false);
            
            // Subscribe to unlock response
            stompSession.subscribe("/user/" + userId + "/queue/unlock-response", new StompFrameHandler() {
                @Override
                public Type getPayloadType(StompHeaders headers) {
                    return UnlockResponse.class;
                }
                
                @Override
                public void handleFrame(StompHeaders headers, Object payload) {
                    UnlockResponse response = (UnlockResponse) payload;
                    lockReleased.set(response.isSuccess());
                    sessionData.remove("lock_" + ncId);
                    responseLatch.countDown();
                }
            });
            
            // Send unlock request
            UnlockRequest unlockRequest = new UnlockRequest(ncId, userId);
            stompSession.send("/app/release-lock", unlockRequest);
            
            boolean responseReceived = responseLatch.await(5, TimeUnit.SECONDS);
            return responseReceived && lockReleased.get();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to release lock for NC " + ncId, e);
        }
    }

    /**
     * Save NC changes with phase and data
     */
    public boolean saveNCChanges(String ncId, String phase, String data) {
        try {
            simulateNetworkDelayIfSet();
            
            // Verify lock is held
            Boolean lockHeld = (Boolean) sessionData.get("lock_" + ncId);
            if (lockHeld == null || !lockHeld) {
                return false; // Cannot save without lock
            }
            
            CountDownLatch saveLatch = new CountDownLatch(1);
            AtomicBoolean saveSuccess = new AtomicBoolean(false);
            
            // Subscribe to save response
            stompSession.subscribe("/user/" + userId + "/queue/save-response", new StompFrameHandler() {
                @Override
                public Type getPayloadType(StompHeaders headers) {
                    return SaveResponse.class;
                }
                
                @Override
                public void handleFrame(StompHeaders headers, Object payload) {
                    SaveResponse response = (SaveResponse) payload;
                    saveSuccess.set(response.isSuccess());
                    saveLatch.countDown();
                }
            });
            
            // Send save request
            SaveRequest saveRequest = new SaveRequest(ncId, userId, phase, data, System.currentTimeMillis());
            stompSession.send("/app/save-nc", saveRequest);
            
            boolean responseReceived = saveLatch.await(15, TimeUnit.SECONDS);
            return responseReceived && saveSuccess.get();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to save NC changes for " + ncId, e);
        }
    }

    /**
     * Save NC changes with optimistic locking version check
     */
    public boolean saveNCChangesWithVersionCheck(String ncId, String data, int expectedVersion) {
        try {
            simulateNetworkDelayIfSet();
            
            CountDownLatch saveLatch = new CountDownLatch(1);
            AtomicBoolean saveSuccess = new AtomicBoolean(false);
            
            stompSession.subscribe("/user/" + userId + "/queue/versioned-save-response", new StompFrameHandler() {
                @Override
                public Type getPayloadType(StompHeaders headers) {
                    return VersionedSaveResponse.class;
                }
                
                @Override
                public void handleFrame(StompHeaders headers, Object payload) {
                    VersionedSaveResponse response = (VersionedSaveResponse) payload;
                    saveSuccess.set(response.isSuccess());
                    saveLatch.countDown();
                }
            });
            
            VersionedSaveRequest saveRequest = new VersionedSaveRequest(ncId, userId, data, expectedVersion);
            stompSession.send("/app/save-nc-versioned", saveRequest);
            
            boolean responseReceived = saveLatch.await(10, TimeUnit.SECONDS);
            return responseReceived && saveSuccess.get();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to save NC with version check for " + ncId, e);
        }
    }

    /**
     * Save NC changes with integrity checksum validation
     */
    public boolean saveNCChangesWithIntegrityCheck(String ncId, String data, String checksum) {
        try {
            simulateNetworkDelayIfSet();
            
            CountDownLatch saveLatch = new CountDownLatch(1);
            AtomicBoolean saveSuccess = new AtomicBoolean(false);
            
            stompSession.subscribe("/user/" + userId + "/queue/integrity-save-response", new StompFrameHandler() {
                @Override
                public Type getPayloadType(StompHeaders headers) {
                    return IntegritySaveResponse.class;
                }
                
                @Override
                public void handleFrame(StompHeaders headers, Object payload) {
                    IntegritySaveResponse response = (IntegritySaveResponse) payload;
                    saveSuccess.set(response.isSuccess());
                    saveLatch.countDown();
                }
            });
            
            IntegritySaveRequest saveRequest = new IntegritySaveRequest(ncId, userId, data, checksum);
            stompSession.send("/app/save-nc-integrity", saveRequest);
            
            boolean responseReceived = saveLatch.await(10, TimeUnit.SECONDS);
            return responseReceived && saveSuccess.get();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to save NC with integrity check for " + ncId, e);
        }
    }

    /**
     * Subscribe to lock notifications via Redis Pub/Sub
     */
    public void subscribeLockNotifications(String ncId, Consumer<String> notificationHandler) {
        try {
            stompSession.subscribe("/topic/lock-notifications/" + ncId, new StompFrameHandler() {
                @Override
                public Type getPayloadType(StompHeaders headers) {
                    return String.class;
                }
                
                @Override
                public void handleFrame(StompHeaders headers, Object payload) {
                    String notification = (String) payload;
                    notificationHandler.accept(notification);
                }
            });
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to subscribe to lock notifications for " + ncId, e);
        }
    }

    /**
     * Calculate data checksum for integrity validation
     */
    public String calculateDataChecksum(String data) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] hashBytes = md.digest(data.getBytes());
            StringBuilder hexString = new StringBuilder();
            for (byte b : hashBytes) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-256 algorithm not available", e);
        }
    }

    /**
     * Get current record version for optimistic locking
     */
    public int getCurrentRecordVersion(String ncId) {
        try {
            CountDownLatch versionLatch = new CountDownLatch(1);
            AtomicReference<Integer> version = new AtomicReference<>(0);
            
            stompSession.subscribe("/user/" + userId + "/queue/version-response", new StompFrameHandler() {
                @Override
                public Type getPayloadType(StompHeaders headers) {
                    return VersionResponse.class;
                }
                
                @Override
                public void handleFrame(StompHeaders headers, Object payload) {
                    VersionResponse response = (VersionResponse) payload;
                    version.set(response.getVersion());
                    versionLatch.countDown();
                }
            });
            
            VersionRequest versionRequest = new VersionRequest(ncId);
            stompSession.send("/app/get-version", versionRequest);
            
            boolean responseReceived = versionLatch.await(5, TimeUnit.SECONDS);
            return responseReceived ? version.get() : 0;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to get current version for " + ncId, e);
        }
    }

    /**
     * Record audit entry for operation tracking
     */
    public boolean recordAuditEntry(String ncId, String operation, String details, LocalDateTime timestamp) {
        try {
            simulateNetworkDelayIfSet();
            
            CountDownLatch auditLatch = new CountDownLatch(1);
            AtomicBoolean auditSuccess = new AtomicBoolean(false);
            
            stompSession.subscribe("/user/" + userId + "/queue/audit-response", new StompFrameHandler() {
                @Override
                public Type getPayloadType(StompHeaders headers) {
                    return AuditResponse.class;
                }
                
                @Override
                public void handleFrame(StompHeaders headers, Object payload) {
                    AuditResponse response = (AuditResponse) payload;
                    auditSuccess.set(response.isSuccess());
                    auditLatch.countDown();
                }
            });
            
            AuditRequest auditRequest = new AuditRequest(ncId, userId, operation, details, 
                                                       timestamp.format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            stompSession.send("/app/audit-entry", auditRequest);
            
            boolean responseReceived = auditLatch.await(5, TimeUnit.SECONDS);
            return responseReceived && auditSuccess.get();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to record audit entry for " + ncId, e);
        }
    }

    /**
     * Advance NC to next phase
     */
    public boolean advanceNCPhase(String ncId, String newPhase) {
        try {
            simulateNetworkDelayIfSet();
            
            CountDownLatch phaseLatch = new CountDownLatch(1);
            AtomicBoolean phaseSuccess = new AtomicBoolean(false);
            
            stompSession.subscribe("/user/" + userId + "/queue/phase-response", new StompFrameHandler() {
                @Override
                public Type getPayloadType(StompHeaders headers) {
                    return PhaseResponse.class;
                }
                
                @Override
                public void handleFrame(StompHeaders headers, Object payload) {
                    PhaseResponse response = (PhaseResponse) payload;
                    phaseSuccess.set(response.isSuccess());
                    phaseLatch.countDown();
                }
            });
            
            PhaseRequest phaseRequest = new PhaseRequest(ncId, userId, newPhase);
            stompSession.send("/app/advance-phase", phaseRequest);
            
            boolean responseReceived = phaseLatch.await(8, TimeUnit.SECONDS);
            return responseReceived && phaseSuccess.get();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to advance phase for " + ncId, e);
        }
    }

    /**
     * Begin database transaction
     */
    public void beginTransaction() {
        transactionActive = true;
        sessionData.put("transaction_active", true);
    }

    /**
     * Commit database transaction
     */
    public void commitTransaction() {
        transactionActive = false;
        sessionData.put("transaction_active", false);
        // Send commit message to server
        stompSession.send("/app/commit-transaction", new TransactionRequest(userId, "COMMIT"));
    }

    /**
     * Rollback database transaction
     */
    public void rollbackTransaction() {
        transactionActive = false;
        sessionData.put("transaction_active", false);
        // Send rollback message to server
        stompSession.send("/app/rollback-transaction", new TransactionRequest(userId, "ROLLBACK"));
    }

    /**
     * Simulate connection drop for testing
     */
    public void simulateConnectionDrop() {
        try {
            if (stompSession != null && stompSession.isConnected()) {
                stompSession.disconnect();
                connected.set(false);
            }
        } catch (Exception e) {
            // Connection drop simulation - exceptions expected
        }
    }

    /**
     * Set network delay for testing network issues
     */
    public void simulateNetworkDelay(int delayMs) {
        this.networkDelayMs = delayMs;
    }

    private void simulateNetworkDelayIfSet() {
        if (networkDelayMs > 0) {
            try {
                Thread.sleep(networkDelayMs);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }

    /**
     * Disconnect and cleanup resources
     */
    public void disconnect() {
        try {
            if (stompSession != null && stompSession.isConnected()) {
                stompSession.disconnect();
            }
            if (stompClient != null) {
                stompClient.stop();
            }
            connected.set(false);
        } catch (Exception e) {
            // Cleanup - exceptions are acceptable
        }
    }

    public boolean isConnected() {
        return connected.get() && stompSession != null && stompSession.isConnected();
    }

    public String getUserId() {
        return userId;
    }

    public int getServerId() {
        return serverId;
    }

    // Message classes for WebSocket communication
    public static class LockRequest {
        private String ncId;
        private String userId;
        private long timestamp;
        
        public LockRequest() {}
        public LockRequest(String ncId, String userId, long timestamp) {
            this.ncId = ncId;
            this.userId = userId;
            this.timestamp = timestamp;
        }
        
        public String getNcId() { return ncId; }
        public void setNcId(String ncId) { this.ncId = ncId; }
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    }

    public static class LockResponse {
        private boolean success;
        private String message;
        
        public LockResponse() {}
        public LockResponse(boolean success, String message) {
            this.success = success;
            this.message = message;
        }
        
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }

    public static class SaveRequest {
        private String ncId;
        private String userId;
        private String phase;
        private String data;
        private long timestamp;
        
        public SaveRequest() {}
        public SaveRequest(String ncId, String userId, String phase, String data, long timestamp) {
            this.ncId = ncId;
            this.userId = userId;
            this.phase = phase;
            this.data = data;
            this.timestamp = timestamp;
        }
        
        public String getNcId() { return ncId; }
        public void setNcId(String ncId) { this.ncId = ncId; }
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public String getPhase() { return phase; }
        public void setPhase(String phase) { this.phase = phase; }
        public String getData() { return data; }
        public void setData(String data) { this.data = data; }
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    }

    public static class SaveResponse {
        private boolean success;
        private String message;
        
        public SaveResponse() {}
        public SaveResponse(boolean success, String message) {
            this.success = success;
            this.message = message;
        }
        
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }

    // Additional message classes would be defined here for other operations...
    // (UnlockRequest, UnlockResponse, VersionedSaveRequest, etc.)
    
    public static class UnlockRequest {
        private String ncId;
        private String userId;
        
        public UnlockRequest() {}
        public UnlockRequest(String ncId, String userId) {
            this.ncId = ncId;
            this.userId = userId;
        }
        
        public String getNcId() { return ncId; }
        public void setNcId(String ncId) { this.ncId = ncId; }
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
    }

    public static class UnlockResponse {
        private boolean success;
        private String message;
        
        public UnlockResponse() {}
        public UnlockResponse(boolean success, String message) {
            this.success = success;
            this.message = message;
        }
        
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }

    // Additional response classes
    public static class VersionedSaveRequest {
        private String ncId;
        private String userId;
        private String data;
        private int expectedVersion;
        
        public VersionedSaveRequest() {}
        public VersionedSaveRequest(String ncId, String userId, String data, int expectedVersion) {
            this.ncId = ncId;
            this.userId = userId;
            this.data = data;
            this.expectedVersion = expectedVersion;
        }
        
        public String getNcId() { return ncId; }
        public void setNcId(String ncId) { this.ncId = ncId; }
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public String getData() { return data; }
        public void setData(String data) { this.data = data; }
        public int getExpectedVersion() { return expectedVersion; }
        public void setExpectedVersion(int expectedVersion) { this.expectedVersion = expectedVersion; }
    }

    public static class VersionedSaveResponse {
        private boolean success;
        private String message;
        private int currentVersion;
        
        public VersionedSaveResponse() {}
        public VersionedSaveResponse(boolean success, String message, int currentVersion) {
            this.success = success;
            this.message = message;
            this.currentVersion = currentVersion;
        }
        
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        public int getCurrentVersion() { return currentVersion; }
        public void setCurrentVersion(int currentVersion) { this.currentVersion = currentVersion; }
    }

    public static class IntegritySaveRequest {
        private String ncId;
        private String userId;
        private String data;
        private String checksum;
        
        public IntegritySaveRequest() {}
        public IntegritySaveRequest(String ncId, String userId, String data, String checksum) {
            this.ncId = ncId;
            this.userId = userId;
            this.data = data;
            this.checksum = checksum;
        }
        
        public String getNcId() { return ncId; }
        public void setNcId(String ncId) { this.ncId = ncId; }
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public String getData() { return data; }
        public void setData(String data) { this.data = data; }
        public String getChecksum() { return checksum; }
        public void setChecksum(String checksum) { this.checksum = checksum; }
    }

    public static class IntegritySaveResponse {
        private boolean success;
        private String message;
        private boolean checksumValid;
        
        public IntegritySaveResponse() {}
        public IntegritySaveResponse(boolean success, String message, boolean checksumValid) {
            this.success = success;
            this.message = message;
            this.checksumValid = checksumValid;
        }
        
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        public boolean isChecksumValid() { return checksumValid; }
        public void setChecksumValid(boolean checksumValid) { this.checksumValid = checksumValid; }
    }

    public static class VersionRequest {
        private String ncId;
        
        public VersionRequest() {}
        public VersionRequest(String ncId) {
            this.ncId = ncId;
        }
        
        public String getNcId() { return ncId; }
        public void setNcId(String ncId) { this.ncId = ncId; }
    }

    public static class VersionResponse {
        private int version;
        private String message;
        
        public VersionResponse() {}
        public VersionResponse(int version, String message) {
            this.version = version;
            this.message = message;
        }
        
        public int getVersion() { return version; }
        public void setVersion(int version) { this.version = version; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }

    public static class AuditRequest {
        private String ncId;
        private String userId;
        private String operation;
        private String details;
        private String timestamp;
        
        public AuditRequest() {}
        public AuditRequest(String ncId, String userId, String operation, String details, String timestamp) {
            this.ncId = ncId;
            this.userId = userId;
            this.operation = operation;
            this.details = details;
            this.timestamp = timestamp;
        }
        
        public String getNcId() { return ncId; }
        public void setNcId(String ncId) { this.ncId = ncId; }
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public String getOperation() { return operation; }
        public void setOperation(String operation) { this.operation = operation; }
        public String getDetails() { return details; }
        public void setDetails(String details) { this.details = details; }
        public String getTimestamp() { return timestamp; }
        public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
    }

    public static class AuditResponse {
        private boolean success;
        private String message;
        
        public AuditResponse() {}
        public AuditResponse(boolean success, String message) {
            this.success = success;
            this.message = message;
        }
        
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }

    public static class PhaseRequest {
        private String ncId;
        private String userId;
        private String newPhase;
        
        public PhaseRequest() {}
        public PhaseRequest(String ncId, String userId, String newPhase) {
            this.ncId = ncId;
            this.userId = userId;
            this.newPhase = newPhase;
        }
        
        public String getNcId() { return ncId; }
        public void setNcId(String ncId) { this.ncId = ncId; }
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public String getNewPhase() { return newPhase; }
        public void setNewPhase(String newPhase) { this.newPhase = newPhase; }
    }

    public static class PhaseResponse {
        private boolean success;
        private String message;
        private String currentPhase;
        
        public PhaseResponse() {}
        public PhaseResponse(boolean success, String message, String currentPhase) {
            this.success = success;
            this.message = message;
            this.currentPhase = currentPhase;
        }
        
        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        public String getCurrentPhase() { return currentPhase; }
        public void setCurrentPhase(String currentPhase) { this.currentPhase = currentPhase; }
    }

    public static class TransactionRequest {
        private String userId;
        private String action;
        
        public TransactionRequest() {}
        public TransactionRequest(String userId, String action) {
            this.userId = userId;
            this.action = action;
        }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        public String getAction() { return action; }
        public void setAction(String action) { this.action = action; }
    }
}