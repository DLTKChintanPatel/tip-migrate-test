// LINT_TAG E433355E4B207B41727C92B62CFC3261C7E55A0056A79D8C90FF3DBAA2B19FD3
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
