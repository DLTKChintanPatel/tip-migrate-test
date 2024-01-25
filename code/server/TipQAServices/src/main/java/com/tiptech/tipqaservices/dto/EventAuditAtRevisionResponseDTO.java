// LINT_TAG 716F1EA09D4179D25EA9C835803150F80FD0BBBE21628F4C567AA7ECB85E3C31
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
