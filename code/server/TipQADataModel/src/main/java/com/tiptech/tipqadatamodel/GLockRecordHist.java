package com.tiptech.tipqadatamodel;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.json.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.json.UTCDateSerializer;

import java.io.Serializable;
import java.util.Date;

/**
 * Entity representing lock history in the G_LOCK_RECORD_HIST table.
 * Tracks all lock operations for auditing and debugging purposes.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
public class GLockRecordHist extends DomainBase implements Serializable {
    
    private static final long serialVersionUID = 1L;
    
    private Long lockHistPk;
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
    private String actionType;
    private String whoModified;
    private Date dateModified;
    
    public GLockRecordHist() {
        super();
        this.dateModified = new Date();
    }
    
    public GLockRecordHist(GLockRecord lockRecord, String actionType) {
        this();
        this.lockPk = lockRecord.getLockPk();
        this.moduleCode = lockRecord.getModuleCode();
        this.recordSn = lockRecord.getRecordSn();
        this.businessUnit = lockRecord.getBusinessUnit();
        this.lockStatus = lockRecord.getLockStatus();
        this.loginId = lockRecord.getLoginId();
        this.nodeId = lockRecord.getNodeId();
        this.sessionId = lockRecord.getSessionId();
        this.lockTimestamp = lockRecord.getLockTimestamp();
        this.lastHeartbeat = lockRecord.getLastHeartbeat();
        this.lockTimeoutMinutes = lockRecord.getLockTimeoutMinutes();
        this.lockType = lockRecord.getLockType();
        this.lockAcquiredCount = lockRecord.getLockAcquiredCount();
        this.clientInfo = lockRecord.getClientInfo();
        this.userAgent = lockRecord.getUserAgent();
        this.actionType = actionType;
        this.whoModified = lockRecord.getWhoModified();
    }
    
    // Primary Key
    public Long getLockHistPk() {
        return lockHistPk;
    }
    
    public void setLockHistPk(Long lockHistPk) {
        this.lockHistPk = lockHistPk;
    }
    
    // Foreign Key to G_LOCK_RECORD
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
    
    // Lock Status at time of history entry
    public String getLockStatus() {
        return lockStatus;
    }
    
    public void setLockStatus(String lockStatus) {
        this.lockStatus = lockStatus;
    }
    
    // User who performed the action
    public String getLoginId() {
        return loginId;
    }
    
    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    // Server node identifier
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
    
    // When the lock was originally acquired
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    public Date getLockTimestamp() {
        return lockTimestamp;
    }
    
    public void setLockTimestamp(Date lockTimestamp) {
        this.lockTimestamp = lockTimestamp;
    }
    
    // Last heartbeat timestamp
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
    
    // Number of times lock had been acquired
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
    
    // User agent string
    public String getUserAgent() {
        return userAgent;
    }
    
    public void setUserAgent(String userAgent) {
        this.userAgent = userAgent;
    }
    
    // Action that created this history entry
    public String getActionType() {
        return actionType;
    }
    
    public void setActionType(String actionType) {
        this.actionType = actionType;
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
    
    @Override
    public String toString() {
        return String.format("GLockRecordHist[histPk=%d, lockPk=%d, action=%s, user=%s, timestamp=%s]", 
            lockHistPk, lockPk, actionType, loginId, dateModified);
    }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        GLockRecordHist that = (GLockRecordHist) obj;
        
        return lockHistPk != null ? lockHistPk.equals(that.lockHistPk) : that.lockHistPk == null;
    }
    
    @Override
    public int hashCode() {
        return lockHistPk != null ? lockHistPk.hashCode() : 0;
    }
}