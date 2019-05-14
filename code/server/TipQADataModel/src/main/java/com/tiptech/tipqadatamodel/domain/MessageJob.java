// LINT_TAG 8E4CDA23030404D78841626C0B938CB5A752B0BEDDAA626B09BC84F3DC9E516E
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;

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
    private Date createdAt;

    public MessageJob(String id) {
        this.setId(id);
    }

    public MessageJob(String nodeId, String topic, String message) {
        this.setNodeId(nodeId);
        this.setTopic(topic);
        this.setMessage(message);
    }
}
