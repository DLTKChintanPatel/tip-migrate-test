// LINT_TAG 353CDA4FC1A3E5580F1A5C515B57338F4BCB1871B8A8A7B7F9F3E9B80857176F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnEventHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class EventAuditListResponseDTO extends BaseDTO{
    private List<SnEventHist> eventAuditList;

    public List<SnEventHist> getEventAuditList() {
        return eventAuditList;
    }

    public void setEventAuditList(List<SnEventHist> eventAuditList) {
        this.eventAuditList = eventAuditList;
    }
}
