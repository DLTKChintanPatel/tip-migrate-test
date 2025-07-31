package com.tiptech.tipqadatamodel.domain;

import java.util.Date;
import jakarta.persistence.*;

@Entity
@Table(name = "RECORD_LOCK")
public class RecordLock {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "RECORD_LOCK_SEQ")
    @SequenceGenerator(name = "RECORD_LOCK_SEQ", sequenceName = "RECORD_LOCK_SEQ", allocationSize = 1)
    @Column(name = "LOCK_ID")
    private Long lockId;

    @Column(name = "RECORD_TYPE", nullable = false, length = 50)
    private String recordType;

    @Column(name = "RECORD_ID", nullable = false, length = 100)
    private String recordId;

    @Column(name = "USER_ID", nullable = false, length = 50)
    private String userId;

    @Column(name = "SESSION_ID", nullable = false, length = 100)
    private String sessionId;

    @Column(name = "LOCK_TYPE", nullable = false, length = 20)
    private String lockType; // READ, WRITE, EXCLUSIVE

    @Column(name = "LOCK_STATUS", nullable = false, length = 20)
    private String lockStatus; // ACTIVE, EXPIRED, RELEASED

    @Column(name = "ACQUIRED_TIME", nullable = false)
    @Temporal(TemporalType.TIMESTAMP)
    private Date acquiredTime;

    @Column(name = "LAST_ACTIVITY_TIME", nullable = false)
    @Temporal(TemporalType.TIMESTAMP)
    private Date lastActivityTime;

    @Column(name = "EXPIRY_TIME", nullable = false)
    @Temporal(TemporalType.TIMESTAMP)
    private Date expiryTime;

    @Column(name = "CLIENT_IP", length = 45)
    private String clientIp;

    @Column(name = "USER_AGENT", length = 500)
    private String userAgent;

    @Column(name = "RECORD_VERSION")
    private Long recordVersion;

    @Column(name = "BUSINESS_UNIT", length = 10)
    private String businessUnit;

    @Column(name = "CREATED_BY", nullable = false, length = 50)
    private String createdBy;

    @Column(name = "CREATED_DATE", nullable = false)
    @Temporal(TemporalType.TIMESTAMP)
    private Date createdDate;

    @Column(name = "UPDATED_BY", length = 50)
    private String updatedBy;

    @Column(name = "UPDATED_DATE")
    @Temporal(TemporalType.TIMESTAMP)
    private Date updatedDate;

    // Constructors
    public RecordLock() {
        this.createdDate = new Date();
        this.acquiredTime = new Date();
        this.lastActivityTime = new Date();
    }

    public RecordLock(String recordType, String recordId, String userId, String sessionId, String lockType) {
        this();
        this.recordType = recordType;
        this.recordId = recordId;
        this.userId = userId;
        this.sessionId = sessionId;
        this.lockType = lockType;
        this.lockStatus = "ACTIVE";
        this.createdBy = userId;
    }

    // Getters and Setters
    public Long getLockId() {
        return lockId;
    }

    public void setLockId(Long lockId) {
        this.lockId = lockId;
    }

    public String getRecordType() {
        return recordType;
    }

    public void setRecordType(String recordType) {
        this.recordType = recordType;
    }

    public String getRecordId() {
        return recordId;
    }

    public void setRecordId(String recordId) {
        this.recordId = recordId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }

    public String getLockType() {
        return lockType;
    }

    public void setLockType(String lockType) {
        this.lockType = lockType;
    }

    public String getLockStatus() {
        return lockStatus;
    }

    public void setLockStatus(String lockStatus) {
        this.lockStatus = lockStatus;
    }

    public Date getAcquiredTime() {
        return acquiredTime;
    }

    public void setAcquiredTime(Date acquiredTime) {
        this.acquiredTime = acquiredTime;
    }

    public Date getLastActivityTime() {
        return lastActivityTime;
    }

    public void setLastActivityTime(Date lastActivityTime) {
        this.lastActivityTime = lastActivityTime;
    }

    public Date getExpiryTime() {
        return expiryTime;
    }

    public void setExpiryTime(Date expiryTime) {
        this.expiryTime = expiryTime;
    }

    public String getClientIp() {
        return clientIp;
    }

    public void setClientIp(String clientIp) {
        this.clientIp = clientIp;
    }

    public String getUserAgent() {
        return userAgent;
    }

    public void setUserAgent(String userAgent) {
        this.userAgent = userAgent;
    }

    public Long getRecordVersion() {
        return recordVersion;
    }

    public void setRecordVersion(Long recordVersion) {
        this.recordVersion = recordVersion;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }

    public Date getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(Date createdDate) {
        this.createdDate = createdDate;
    }

    public String getUpdatedBy() {
        return updatedBy;
    }

    public void setUpdatedBy(String updatedBy) {
        this.updatedBy = updatedBy;
    }

    public Date getUpdatedDate() {
        return updatedDate;
    }

    public void setUpdatedDate(Date updatedDate) {
        this.updatedDate = updatedDate;
    }

    public void updateLastActivity() {
        this.lastActivityTime = new Date();
        this.updatedDate = new Date();
    }

    public boolean isExpired() {
        return this.expiryTime != null && new Date().after(this.expiryTime);
    }

    public boolean isActive() {
        return "ACTIVE".equals(this.lockStatus) && !isExpired();
    }

    @Override
    public String toString() {
        return "RecordLock{" +
                "lockId=" + lockId +
                ", recordType='" + recordType + '\'' +
                ", recordId='" + recordId + '\'' +
                ", userId='" + userId + '\'' +
                ", sessionId='" + sessionId + '\'' +
                ", lockType='" + lockType + '\'' +
                ", lockStatus='" + lockStatus + '\'' +
                ", acquiredTime=" + acquiredTime +
                ", expiryTime=" + expiryTime +
                '}';
    }
}