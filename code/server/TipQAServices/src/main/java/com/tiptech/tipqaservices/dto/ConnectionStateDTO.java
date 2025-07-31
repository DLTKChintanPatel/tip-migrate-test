package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class ConnectionStateDTO {
    
    @JsonProperty("sessionId")
    private String sessionId;
    
    @JsonProperty("userId")
    private String userId;
    
    @JsonProperty("connectionId")
    private String connectionId;
    
    @JsonProperty("serverId")
    private String serverId;
    
    @JsonProperty("status")
    private ConnectionStatus status;
    
    @JsonProperty("connectedAt")
    private LocalDateTime connectedAt;
    
    @JsonProperty("lastHeartbeat")
    private LocalDateTime lastHeartbeat;
    
    @JsonProperty("lastActivity")
    private LocalDateTime lastActivity;
    
    @JsonProperty("subscribedChannels")
    private Map<String, LocalDateTime> subscribedChannels;
    
    @JsonProperty("lockedRecords")
    private Map<String, RecordLockInfo> lockedRecords;
    
    @JsonProperty("bufferedMessages")
    private Integer bufferedMessageCount;
    
    @JsonProperty("clientVersion")
    private String clientVersion;
    
    @JsonProperty("userAgent")
    private String userAgent;
    
    @JsonProperty("permissions")
    private Map<String, Boolean> permissions;
    
    public ConnectionStateDTO() {
        this.subscribedChannels = new ConcurrentHashMap<>();
        this.lockedRecords = new ConcurrentHashMap<>();
        this.permissions = new ConcurrentHashMap<>();
        this.status = ConnectionStatus.CONNECTING;
        this.connectedAt = LocalDateTime.now();
        this.lastHeartbeat = LocalDateTime.now();
        this.lastActivity = LocalDateTime.now();
        this.bufferedMessageCount = 0;
    }
    
    public enum ConnectionStatus {
        CONNECTING,
        CONNECTED,
        DISCONNECTED,
        RECONNECTING,
        TIMEOUT,
        ERROR
    }
    
    public static class RecordLockInfo {
        @JsonProperty("recordId")
        private String recordId;
        
        @JsonProperty("recordType")
        private String recordType;
        
        @JsonProperty("lockType")
        private LockType lockType;
        
        @JsonProperty("lockedAt")
        private LocalDateTime lockedAt;
        
        @JsonProperty("expiresAt")
        private LocalDateTime expiresAt;
        
        @JsonProperty("version")
        private Long version;
        
        public enum LockType {
            READ,
            WRITE,
            EXCLUSIVE
        }

        // Getters and Setters
        public String getRecordId() {
            return recordId;
        }

        public void setRecordId(String recordId) {
            this.recordId = recordId;
        }

        public String getRecordType() {
            return recordType;
        }

        public void setRecordType(String recordType) {
            this.recordType = recordType;
        }

        public LockType getLockType() {
            return lockType;
        }

        public void setLockType(LockType lockType) {
            this.lockType = lockType;
        }

        public LocalDateTime getLockedAt() {
            return lockedAt;
        }

        public void setLockedAt(LocalDateTime lockedAt) {
            this.lockedAt = lockedAt;
        }

        public LocalDateTime getExpiresAt() {
            return expiresAt;
        }

        public void setExpiresAt(LocalDateTime expiresAt) {
            this.expiresAt = expiresAt;
        }

        public Long getVersion() {
            return version;
        }

        public void setVersion(Long version) {
            this.version = version;
        }
    }

    // Getters and Setters
    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getConnectionId() {
        return connectionId;
    }

    public void setConnectionId(String connectionId) {
        this.connectionId = connectionId;
    }

    public String getServerId() {
        return serverId;
    }

    public void setServerId(String serverId) {
        this.serverId = serverId;
    }

    public ConnectionStatus getStatus() {
        return status;
    }

    public void setStatus(ConnectionStatus status) {
        this.status = status;
    }

    public LocalDateTime getConnectedAt() {
        return connectedAt;
    }

    public void setConnectedAt(LocalDateTime connectedAt) {
        this.connectedAt = connectedAt;
    }

    public LocalDateTime getLastHeartbeat() {
        return lastHeartbeat;
    }

    public void setLastHeartbeat(LocalDateTime lastHeartbeat) {
        this.lastHeartbeat = lastHeartbeat;
    }

    public LocalDateTime getLastActivity() {
        return lastActivity;
    }

    public void setLastActivity(LocalDateTime lastActivity) {
        this.lastActivity = lastActivity;
    }

    public Map<String, LocalDateTime> getSubscribedChannels() {
        return subscribedChannels;
    }

    public void setSubscribedChannels(Map<String, LocalDateTime> subscribedChannels) {
        this.subscribedChannels = subscribedChannels;
    }

    public Map<String, RecordLockInfo> getLockedRecords() {
        return lockedRecords;
    }

    public void setLockedRecords(Map<String, RecordLockInfo> lockedRecords) {
        this.lockedRecords = lockedRecords;
    }

    public Integer getBufferedMessageCount() {
        return bufferedMessageCount;
    }

    public void setBufferedMessageCount(Integer bufferedMessageCount) {
        this.bufferedMessageCount = bufferedMessageCount;
    }

    public String getClientVersion() {
        return clientVersion;
    }

    public void setClientVersion(String clientVersion) {
        this.clientVersion = clientVersion;
    }

    public String getUserAgent() {
        return userAgent;
    }

    public void setUserAgent(String userAgent) {
        this.userAgent = userAgent;
    }

    public Map<String, Boolean> getPermissions() {
        return permissions;
    }

    public void setPermissions(Map<String, Boolean> permissions) {
        this.permissions = permissions;
    }
    
    public void updateLastActivity() {
        this.lastActivity = LocalDateTime.now();
    }
    
    public void updateLastHeartbeat() {
        this.lastHeartbeat = LocalDateTime.now();
    }
    
    public boolean isExpired(int timeoutMinutes) {
        return lastHeartbeat.isBefore(LocalDateTime.now().minusMinutes(timeoutMinutes));
    }
}