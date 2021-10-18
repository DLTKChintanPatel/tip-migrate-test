// LINT_TAG 40C61FC2A93D95920DDEB240CF7E38526BD0CE8740BFE767E9F04240F7F0B9C2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnEventHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author tab
 */
public class EventAuditAtRevisionResponseDTO extends BaseDTO{
    private SnEventHist eventAudit;

    public SnEventHist getEventAudit() {
        return eventAudit;
    }

    public void setEventAudit(SnEventHist eventAudit) {
        this.eventAudit = eventAudit;
    }
}
