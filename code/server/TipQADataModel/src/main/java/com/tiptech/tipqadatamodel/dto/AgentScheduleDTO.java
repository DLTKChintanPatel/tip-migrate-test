// LINT_TAG 8B3DF91ED06CC620B97924041732DAB2ED80CCC79D0475440120DE9CB98725A3
package com.tiptech.tipqadatamodel.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.concurrent.TimeUnit;

/**
 * @author touhid
 */
@AllArgsConstructor
@Getter
@Setter
public class AgentScheduleDTO {
    private long lapse;
    private long delay;
    private TimeUnit unit;

    @Override
    public String toString() {
        return "AgentScheduleDTO{" + "lapse=" + lapse + ", delay=" + delay + ", unit=" + unit + '}';
    }
    
    
}
