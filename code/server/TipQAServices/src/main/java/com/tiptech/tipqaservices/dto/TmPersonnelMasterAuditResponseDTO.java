// LINT_TAG C2AEF77E36F79E0718014A9C2B45A5BD3C135DD6332C280779DE2A1B493D104E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TmPersonnelAudit;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBumAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class TmPersonnelMasterAuditResponseDTO extends BaseDTO{
    private List<TmPersonnelAudit> tmPersonnelAuditList;
    private List<TmPersonnelBumAudit> tmPersonnelBumAuditList;

    public List<TmPersonnelAudit> getTmPersonnelAuditList() {
        return tmPersonnelAuditList;
    }

    public void setTmPersonnelAuditList(List<TmPersonnelAudit> tmPersonnelAuditList) {
        this.tmPersonnelAuditList = tmPersonnelAuditList;
    }

    public List<TmPersonnelBumAudit> getTmPersonnelBumAuditList() {
        return tmPersonnelBumAuditList;
    }

    public void setTmPersonnelBumAuditList(List<TmPersonnelBumAudit> tmPersonnelBumAuditList) {
        this.tmPersonnelBumAuditList = tmPersonnelBumAuditList;
    }
    
    
}
