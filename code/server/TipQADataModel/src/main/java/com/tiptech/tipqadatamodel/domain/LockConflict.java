package com.tiptech.tipqadatamodel.domain;

import java.util.Date;
import jakarta.persistence.*;

@Entity
@Table(name = "LOCK_CONFLICT")
public class LockConflict {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "LOCK_CONFLICT_SEQ")
    @SequenceGenerator(name = "LOCK_CONFLICT_SEQ", sequenceName = "LOCK_CONFLICT_SEQ", allocationSize = 1)
    @Column(name = "CONFLICT_ID")
    private Long conflictId;

    @Column(name = "RECORD_TYPE", nullable = false, length = 50)
    private String recordType;

    @Column(name = "RECORD_ID", nullable = false, length = 100)
    private String recordId;

    @Column(name = "EXISTING_LOCK_ID")
    private Long existingLockId;

    @Column(name = "REQUESTING_USER_ID", nullable = false, length = 50)
    private String requestingUserId;

    @Column(name = "REQUESTING_SESSION_ID", nullable = false, length = 100)
    private String requestingSessionId;

    @Column(name = "REQUESTED_LOCK_TYPE", nullable = false, length = 20)
    private String requestedLockType;

    @Column(name = "CONFLICT_TYPE", nullable = false, length = 50)
    private String conflictType; // VERSION_MISMATCH, CONCURRENT_EDIT, LOCK_TIMEOUT

    @Column(name = "CONFLICT_STATUS", nullable = false, length = 20)
    private String conflictStatus; // PENDING, RESOLVED, REJECTED

    @Column(name = "RESOLUTION_ACTION", length = 50)
    private String resolutionAction; // FORCE_UNLOCK, REFRESH_REQUIRED, MERGE_CHANGES

    @Column(name = "CLIENT_IP", length = 45)
    private String clientIp;

    @Column(name = "CURRENT_RECORD_VERSION")
    private Long currentRecordVersion;

    @Column(name = "REQUESTED_RECORD_VERSION")
    private Long requestedRecordVersion;

    @Column(name = "CONFLICT_MESSAGE", length = 1000)
    private String conflictMessage;

    @Column(name = "CREATED_DATE", nullable = false)
    @Temporal(TemporalType.TIMESTAMP)
    private Date createdDate;

    @Column(name = "RESOLVED_DATE")
    @Temporal(TemporalType.TIMESTAMP)
    private Date resolvedDate;

    @Column(name = "RESOLVED_BY", length = 50)
    private String resolvedBy;

    // Constructors
    public LockConflict() {
        this.createdDate = new Date();
        this.conflictStatus = "PENDING";
    }

    public LockConflict(String recordType, String recordId, String requestingUserId, 
                       String requestingSessionId, String requestedLockType, String conflictType) {
        this();
        this.recordType = recordType;
        this.recordId = recordId;
        this.requestingUserId = requestingUserId;
        this.requestingSessionId = requestingSessionId;
        this.requestedLockType = requestedLockType;
        this.conflictType = conflictType;
    }

    // Getters and Setters
    public Long getConflictId() {
        return conflictId;
    }

    public void setConflictId(Long conflictId) {
        this.conflictId = conflictId;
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

    public Long getExistingLockId() {
        return existingLockId;
    }

    public void setExistingLockId(Long existingLockId) {
        this.existingLockId = existingLockId;
    }

    public String getRequestingUserId() {
        return requestingUserId;
    }

    public void setRequestingUserId(String requestingUserId) {
        this.requestingUserId = requestingUserId;
    }

    public String getRequestingSessionId() {
        return requestingSessionId;
    }

    public void setRequestingSessionId(String requestingSessionId) {
        this.requestingSessionId = requestingSessionId;
    }

    public String getRequestedLockType() {
        return requestedLockType;
    }

    public void setRequestedLockType(String requestedLockType) {
        this.requestedLockType = requestedLockType;
    }

    public String getConflictType() {
        return conflictType;
    }

    public void setConflictType(String conflictType) {
        this.conflictType = conflictType;
    }

    public String getConflictStatus() {
        return conflictStatus;
    }

    public void setConflictStatus(String conflictStatus) {
        this.conflictStatus = conflictStatus;
    }

    public String getResolutionAction() {
        return resolutionAction;
    }

    public void setResolutionAction(String resolutionAction) {
        this.resolutionAction = resolutionAction;
    }

    public String getClientIp() {
        return clientIp;
    }

    public void setClientIp(String clientIp) {
        this.clientIp = clientIp;
    }

    public Long getCurrentRecordVersion() {
        return currentRecordVersion;
    }

    public void setCurrentRecordVersion(Long currentRecordVersion) {
        this.currentRecordVersion = currentRecordVersion;
    }

    public Long getRequestedRecordVersion() {
        return requestedRecordVersion;
    }

    public void setRequestedRecordVersion(Long requestedRecordVersion) {
        this.requestedRecordVersion = requestedRecordVersion;
    }

    public String getConflictMessage() {
        return conflictMessage;
    }

    public void setConflictMessage(String conflictMessage) {
        this.conflictMessage = conflictMessage;
    }

    public Date getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(Date createdDate) {
        this.createdDate = createdDate;
    }

    public Date getResolvedDate() {
        return resolvedDate;
    }

    public void setResolvedDate(Date resolvedDate) {
        this.resolvedDate = resolvedDate;
    }

    public String getResolvedBy() {
        return resolvedBy;
    }

    public void setResolvedBy(String resolvedBy) {
        this.resolvedBy = resolvedBy;
    }

    public void resolve(String resolutionAction, String resolvedBy) {
        this.conflictStatus = "RESOLVED";
        this.resolutionAction = resolutionAction;
        this.resolvedBy = resolvedBy;
        this.resolvedDate = new Date();
    }

    public void reject(String reason) {
        this.conflictStatus = "REJECTED";
        this.conflictMessage = reason;
        this.resolvedDate = new Date();
    }

    @Override
    public String toString() {
        return "LockConflict{" +
                "conflictId=" + conflictId +
                ", recordType='" + recordType + '\'' +
                ", recordId='" + recordId + '\'' +
                ", requestingUserId='" + requestingUserId + '\'' +
                ", conflictType='" + conflictType + '\'' +
                ", conflictStatus='" + conflictStatus + '\'' +
                ", createdDate=" + createdDate +
                '}';
    }
}