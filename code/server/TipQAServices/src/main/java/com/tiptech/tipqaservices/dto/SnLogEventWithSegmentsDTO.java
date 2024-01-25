// LINT_TAG 3F725054D42243E594BD9CD312317C4A6F1585D677750E6BFD5CE2E42EAF5F87
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnLogEventDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class SnLogEventWithSegmentsDTO extends BaseDTO{
    private SnLogEventDTO logEvent;
    private List<SnCustomData> customDataSegments;

    public SnLogEventDTO getLogEvent() {
        return logEvent;
    }

    public void setLogEvent(SnLogEventDTO logEvent) {
        this.logEvent = logEvent;
    }

    public List<SnCustomData> getCustomDataSegments() {
        return customDataSegments;
    }

    public void setCustomDataSegments(List<SnCustomData> customDataSegments) {
        this.customDataSegments = customDataSegments;
    }
}
