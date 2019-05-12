// LINT_TAG 16A06F14FFEAA2437969B5F9F89905AC4399EC7E29282933EAB3252E26667C0A
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * @author touhid
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MessageJob {
    private String id;
    private long nodeId;
    private String topic;
    private String message;
    private long createdAt;

    public MessageJob(String id) {
        this.setId(id);
    }

    public MessageJob(long nodeId, String topic, String message) {
        this.setNodeId(nodeId);
        this.setTopic(topic);
        this.setMessage(message);
    }
}
