package com.tiptech.tipqadatamodel;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.json.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.json.UTCDateSerializer;

import java.io.Serializable;
import java.util.Date;

/**
 * Entity representing a record lock in the G_LOCK_RECORD table.
 * Used for server-side lock management to prevent concurrent user overwrites.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
public class GLockRecord extends DomainBase implements Serializable {
    
    private static final long serialVersionUID = 1L;
    
    public static final String LOCK_STATUS_LOCKED = "LOCKED";
    public static final String LOCK_STATUS_UNLOCKED = "UNLOCKED";
    public static final String LOCK_STATUS_EXPIRED = "EXPIRED";
    public static final String LOCK_STATUS_TIMEOUT = "TIMEOUT";
    
    public static final String LOCK_TYPE_EXCLUSIVE = "EXCLUSIVE";
    public static final String LOCK_TYPE_SHARED = "SHARED";
    
    public static final String ACTION_TYPE_ACQUIRE = "ACQUIRE";
    public static final String ACTION_TYPE_RELEASE = "RELEASE";
    public static final String ACTION_TYPE_TIMEOUT = "TIMEOUT";
    public static final String ACTION_TYPE_HEARTBEAT = "HEARTBEAT";
    public static final String ACTION_TYPE_FORCE_RELEASE = "FORCE_RELEASE";
    
    private Long lockPk;
    private String moduleCode;
    private Long recordSn;
    private String businessUnit;
    private String lockStatus;
    private String loginId;
    private String nodeId;
    private String sessionId;
    private Date lockTimestamp;
    private Date lastHeartbeat;
    private Integer lockTimeoutMinutes;
    private String lockType;
    private Integer lockAcquiredCount;
    private String clientInfo;
    private String userAgent;
    private String whoModified;
    private Date dateModified;
    
    public GLockRecord() {
        super();
        this.lockStatus = LOCK_STATUS_LOCKED;
        this.lockType = LOCK_TYPE_EXCLUSIVE;
        this.lockTimeoutMinutes = 30;
        this.lockAcquiredCount = 1;
        this.lockTimestamp = new Date();
    }
    
    public GLockRecord(String moduleCode, Long recordSn, String businessUnit, String loginId) {
        this();
        this.moduleCode = moduleCode;
        this.recordSn = recordSn;
        this.businessUnit = businessUnit;
        this.loginId = loginId;
    }
    
    // Primary Key
    public Long getLockPk() {
        return lockPk;
    }
    
    public void setLockPk(Long lockPk) {
        this.lockPk = lockPk;
    }
    
    // Module Code (NC, CA, IP, RI, etc.)
    public String getModuleCode() {
        return moduleCode;
    }
    
    public void setModuleCode(String moduleCode) {
        this.moduleCode = moduleCode;
    }
    
    // Record Serial Number being locked
    public Long getRecordSn() {
        return recordSn;
    }
    
    public void setRecordSn(Long recordSn) {
        this.recordSn = recordSn;
    }
    
    // Business Unit for multi-tenant support
    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    // Lock Status (LOCKED, UNLOCKED, EXPIRED, TIMEOUT)
    public String getLockStatus() {
        return lockStatus;
    }
    
    public void setLockStatus(String lockStatus) {
        this.lockStatus = lockStatus;
    }
    
    // User who acquired the lock
    public String getLoginId() {
        return loginId;
    }
    
    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    // Server node identifier for multi-server support
    public String getNodeId() {
        return nodeId;
    }
    
    public void setNodeId(String nodeId) {
        this.nodeId = nodeId;
    }
    
    // HTTP Session ID
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
    
    // When the lock was acquired
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    public Date getLockTimestamp() {
        return lockTimestamp;
    }
    
    public void setLockTimestamp(Date lockTimestamp) {
        this.lockTimestamp = lockTimestamp;
    }
    
    // Last heartbeat to keep lock alive
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    public Date getLastHeartbeat() {
        return lastHeartbeat;
    }
    
    public void setLastHeartbeat(Date lastHeartbeat) {
        this.lastHeartbeat = lastHeartbeat;
    }
    
    // Lock timeout in minutes
    public Integer getLockTimeoutMinutes() {
        return lockTimeoutMinutes;
    }
    
    public void setLockTimeoutMinutes(Integer lockTimeoutMinutes) {
        this.lockTimeoutMinutes = lockTimeoutMinutes;
    }
    
    // Lock type (EXCLUSIVE, SHARED)
    public String getLockType() {
        return lockType;
    }
    
    public void setLockType(String lockType) {
        this.lockType = lockType;
    }
    
    // Number of times lock has been acquired (for reentrancy)
    public Integer getLockAcquiredCount() {
        return lockAcquiredCount;
    }
    
    public void setLockAcquiredCount(Integer lockAcquiredCount) {
        this.lockAcquiredCount = lockAcquiredCount;
    }
    
    // Client connection info
    public String getClientInfo() {
        return clientInfo;
    }
    
    public void setClientInfo(String clientInfo) {
        this.clientInfo = clientInfo;
    }
    
    // User agent string from HTTP request
    public String getUserAgent() {
        return userAgent;
    }
    
    public void setUserAgent(String userAgent) {
        this.userAgent = userAgent;
    }
    
    // Audit fields
    public String getWhoModified() {
        return whoModified;
    }
    
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    public Date getDateModified() {
        return dateModified;
    }
    
    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
    
    // Utility methods
    
    /**
     * Check if the lock has expired based on timeout
     */
    @JsonIgnore
    public boolean isExpired() {
        if (lockTimestamp == null || lockTimeoutMinutes == null) {
            return false;
        }
        
        long lockTime = lockTimestamp.getTime();
        long timeoutMillis = lockTimeoutMinutes * 60 * 1000L;
        long currentTime = System.currentTimeMillis();
        
        return (currentTime - lockTime) > timeoutMillis;
    }
    
    /**
     * Check if the lock needs a heartbeat (80% of timeout period)
     */
    @JsonIgnore
    public boolean needsHeartbeat() {
        if (lastHeartbeat == null || lockTimeoutMinutes == null) {
            return true;
        }
        
        long lastHeartbeatTime = lastHeartbeat.getTime();
        long heartbeatInterval = (long) (lockTimeoutMinutes * 60 * 1000L * 0.8);
        long currentTime = System.currentTimeMillis();
        
        return (currentTime - lastHeartbeatTime) > heartbeatInterval;
    }
    
    /**
     * Update heartbeat timestamp
     */
    public void updateHeartbeat() {
        this.lastHeartbeat = new Date();
        this.dateModified = new Date();
    }
    
    /**
     * Get unique lock key for this record
     */
    @JsonIgnore
    public String getLockKey() {
        return String.format("%s:%s:%s", moduleCode, recordSn, businessUnit);
    }
    
    /**
     * Check if this lock is owned by the specified user and session
     */
    public boolean isOwnedBy(String loginId, String sessionId) {
        return this.loginId != null && this.loginId.equals(loginId) &&
               this.sessionId != null && this.sessionId.equals(sessionId);
    }
    
    @Override
    public String toString() {
        return String.format("GLockRecord[lockPk=%d, key=%s, status=%s, owner=%s, timestamp=%s]", 
            lockPk, getLockKey(), lockStatus, loginId, lockTimestamp);
    }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        GLockRecord that = (GLockRecord) obj;
        
        return lockPk != null ? lockPk.equals(that.lockPk) : that.lockPk == null;
    }
    
    @Override
    public int hashCode() {
        return lockPk != null ? lockPk.hashCode() : 0;
    }
}