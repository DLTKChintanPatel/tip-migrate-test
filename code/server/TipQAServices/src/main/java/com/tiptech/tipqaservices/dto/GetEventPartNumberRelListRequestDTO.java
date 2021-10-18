// LINT_TAG 324C2CA28CC7D2FBBCC9ABC0CA1C3CB40661BFED819A3A15A410BC72389765EC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class GetEventPartNumberRelListRequestDTO extends BaseRequestDTO {

    private String eventType;
    private Long revision;

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }
}
