// LINT_TAG 17E87FF6301291EF6B072940250257FB898092B12ECF40591E6E731D1438A7F0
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

    public static MessageJob withID(String id) {
        MessageJob job;

        job = new MessageJob();
        job.setId(id);

        return job;
    }
}
