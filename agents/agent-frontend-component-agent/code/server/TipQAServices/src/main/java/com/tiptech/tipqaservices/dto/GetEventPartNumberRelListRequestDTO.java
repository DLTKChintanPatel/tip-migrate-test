// LINT_TAG EA8FF1BF7142139AD5B56B1A03E37A30EA9EA75BC826C10643D61B98C8FF404D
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
