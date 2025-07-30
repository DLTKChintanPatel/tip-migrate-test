// LINT_TAG WEBSOCKET_MESSAGE_DTO_FOR_REDIS_PUBSUB
package com.tiptech.tipqaweb.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WebSocketMessage {
    private String messageId;
    private String destination;
    private String targetSession;
    private Object payload;
    private String sourceNodeId;
    private Date timestamp;
    private String messageType;

    public WebSocketMessage(String destination, Object payload, String sourceNodeId) {
        this.destination = destination;
        this.payload = payload;
        this.sourceNodeId = sourceNodeId;
        this.timestamp = new Date();
        this.messageId = generateMessageId();
        this.messageType = "BROADCAST";
    }

    public WebSocketMessage(String destination, String targetSession, Object payload, String sourceNodeId) {
        this.destination = destination;
        this.targetSession = targetSession;
        this.payload = payload;
        this.sourceNodeId = sourceNodeId;
        this.timestamp = new Date();
        this.messageId = generateMessageId();
        this.messageType = "DIRECT";
    }

    private String generateMessageId() {
        return String.format("%s-%d", sourceNodeId, System.currentTimeMillis());
    }
}