// LINT_TAG A7DAD81FE4C5297C417413293A1F25B54FA48F534C18343106E33BE1A34A9556
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnEventSegmentRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class SaveUpdateEventSegmentRelRequestDTO extends BaseRequestDTO {

    private String eventType;
    private List<SnEventSegmentRel> eventSegmentRelList;

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public List<SnEventSegmentRel> getEventSegmentRelList() {
        return eventSegmentRelList;
    }

    public void setEventSegmentRelList(List<SnEventSegmentRel> eventSegmentRelList) {
        this.eventSegmentRelList = eventSegmentRelList;
    }
}
