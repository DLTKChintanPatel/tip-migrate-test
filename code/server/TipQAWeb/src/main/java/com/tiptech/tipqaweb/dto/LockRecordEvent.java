// LINT_TAG LOCK_RECORD_EVENT_DTO_FOR_REDIS_PUBSUB
package com.tiptech.tipqaweb.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LockRecordEvent {
    private String recordId;
    private String recordType;
    private String action; // LOCK, UNLOCK, REFRESH
    private String userId;
    private String sessionId;
    private String nodeId;
    private Date timestamp;
    private Long lockDuration;
    private String businessUnit;

    public LockRecordEvent(String recordId, String recordType, String action, String userId, String sessionId, String nodeId) {
        this.recordId = recordId;
        this.recordType = recordType;
        this.action = action;
        this.userId = userId;
        this.sessionId = sessionId;
        this.nodeId = nodeId;
        this.timestamp = new Date();
    }

    public boolean isLockAction() {
        return "LOCK".equals(action);
    }

    public boolean isUnlockAction() {
        return "UNLOCK".equals(action);
    }

    public boolean isRefreshAction() {
        return "REFRESH".equals(action);
    }
}