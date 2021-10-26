// LINT_TAG 6150E95AE746A7DC777C43DCC29379C9FF4CADB6585C1CD610FDFF97E20D2FB0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnLogEventDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class LogEventListResponseDTO extends BaseDTO{
    private List<SnLogEventDTO> logEventList;
    private List<SnLogEventWithSegmentsDTO> logEventWithSegmentsList;
    private List<GUiElements> gUiElementsList;

    public List<SnLogEventDTO> getLogEventList() {
        return logEventList;
    }

    public void setLogEventList(List<SnLogEventDTO> logEventList) {
        this.logEventList = logEventList;
    }

    public List<SnLogEventWithSegmentsDTO> getLogEventWithSegmentsList() {
        return logEventWithSegmentsList;
    }

    public void setLogEventWithSegmentsList(List<SnLogEventWithSegmentsDTO> logEventWithSegmentsList) {
        this.logEventWithSegmentsList = logEventWithSegmentsList;
    }

    public List<GUiElements> getgUiElementsList() {
        return gUiElementsList;
    }

    public void setgUiElementsList(List<GUiElements> gUiElementsList) {
        this.gUiElementsList = gUiElementsList;
    }
}
