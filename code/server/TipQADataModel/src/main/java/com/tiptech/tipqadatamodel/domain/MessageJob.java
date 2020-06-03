// LINT_TAG F5B2D0C1447D6826ED4D202ADF6B4BB7E98DD21F9292473536DCD5F6E259686E
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

import java.util.Date;

/**
 * @author touhid
 */
@AllArgsConstructor
public class MessageJob {
    private String id;
    private String nodeId;
    private String topic;
    private String message;
    private Date createdAt;

    public MessageJob() {
    }

    public MessageJob(String id) {
        this.setId(id);
    }

    public MessageJob(String nodeId, String topic, String message) {
        this.setNodeId(nodeId);
        this.setTopic(topic);
        this.setMessage(message);
    }


    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getNodeId() {
        return nodeId;
    }

    public void setNodeId(String nodeId) {
        this.nodeId = nodeId;
    }

    public String getTopic() {
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }
}
