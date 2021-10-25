// LINT_TAG 3F3A35B12D1201042780C05B67C2653D386B856F83507549BF73A64A72C5F594
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnLogEvent;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class CreateLogEventRequestDTO extends BaseRequestDTO{
    private SnLogEvent logEvent;
    private List<SnCustomElementDataDTO> customElementsData;

    public SnLogEvent getLogEvent() {
        return logEvent;
    }

    public void setLogEvent(SnLogEvent logEvent) {
        this.logEvent = logEvent;
    }

    public List<SnCustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<SnCustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }
}
