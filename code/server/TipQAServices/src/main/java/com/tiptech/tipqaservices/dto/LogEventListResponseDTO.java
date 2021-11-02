// LINT_TAG 27D6FC87C5D5A51C1F1D0E400EE24692CECFF4ADCB2600F69C8815D06311144C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GUiElementsDTO;
import com.tiptech.tipqadatamodel.dto.SnLogEventDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class LogEventListResponseDTO extends BaseDTO{
    private List<SnLogEventDTO> logEventList;
    private List<SnLogEventWithSegmentsDTO> logEventWithSegmentsList;
    private List<GUiElementsDTO> gUiElementsList;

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

    public List<GUiElementsDTO> getgUiElementsList() {
        return gUiElementsList;
    }

    public void setgUiElementsList(List<GUiElementsDTO> gUiElementsList) {
        this.gUiElementsList = gUiElementsList;
    }
}
