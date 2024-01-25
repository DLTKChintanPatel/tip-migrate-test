// LINT_TAG 3AC0B486EAD59EAA9477B54D7F60D2043E2B188E13A1BB8AB58D4FEDBAD271BD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnEventPartNumberRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class SaveUpdateEventPartNumberRelRequestDTO extends BaseRequestDTO {

    private String eventType;
    private List<SnEventPartNumberRel> eventPartNumberRelList;

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public List<SnEventPartNumberRel> getEventPartNumberRelList() {
        return eventPartNumberRelList;
    }

    public void setEventPartNumberRelList(List<SnEventPartNumberRel> eventPartNumberRelList) {
        this.eventPartNumberRelList = eventPartNumberRelList;
    }
}
