// LINT_TAG CB7E0E13951603C6947911C587C6F154CA96B8A46A34D0C2DC898F02D275797B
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
    private String nodeId;
    private String topic;
    private String message;
    private long createdAt;

    public MessageJob(String id) {
        this.setId(id);
    }

    public MessageJob(String nodeId, String topic, String message) {
        this.setNodeId(nodeId);
        this.setTopic(topic);
        this.setMessage(message);
    }
}
