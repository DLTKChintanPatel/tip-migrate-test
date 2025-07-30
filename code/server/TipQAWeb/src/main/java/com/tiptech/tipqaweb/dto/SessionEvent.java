// LINT_TAG SESSION_EVENT_DTO_FOR_REDIS_PUBSUB
package com.tiptech.tipqaweb.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SessionEvent {
    private String sessionId;
    private String nodeId;
    private String eventType;
    private Date timestamp;
    private String userId;
    private Map<String, Object> metadata;

    public SessionEvent(String sessionId, String nodeId, String eventType) {
        this.sessionId = sessionId;
        this.nodeId = nodeId;
        this.eventType = eventType;
        this.timestamp = new Date();
        this.metadata = new HashMap<>();
    }

    public SessionEvent(String sessionId, String nodeId, String eventType, String userId) {
        this(sessionId, nodeId, eventType);
        this.userId = userId;
    }

    public void addMetadata(String key, Object value) {
        if (this.metadata == null) {
            this.metadata = new HashMap<>();
        }
        this.metadata.put(key, value);
    }
}