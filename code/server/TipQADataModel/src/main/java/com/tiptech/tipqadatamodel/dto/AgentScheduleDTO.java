// LINT_TAG 9CC98CC873EE63BAECE75E2AE11095CDBED8AF2C512254F50B090F4A2CE7227A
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
}
