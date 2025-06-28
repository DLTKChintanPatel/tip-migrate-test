// LINT_TAG FCD83F9DD2A8AAE690F97DDB359C54D4782C24E5CDB91BF09DB279A1AD7C5C20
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
