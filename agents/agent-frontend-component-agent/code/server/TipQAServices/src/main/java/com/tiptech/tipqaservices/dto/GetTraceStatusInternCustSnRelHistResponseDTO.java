// LINT_TAG 55367A8E9602EBF81BF42C39C0CF8381D1E612BF5AF47F7C3E6C8651FFAB6E07
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssignAudit;
import com.tiptech.tipqadatamodel.domain.SnTransCurrAudit;
import com.tiptech.tipqadatamodel.domain.SnTransHistAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetTraceStatusInternCustSnRelHistResponseDTO extends BaseDTO{
    private List<GSerialAssignAudit> gSerialAssignAuditList;
    private List<SnTransCurrAudit> snTransCurrAuditList;
    private List<SnTransHistAudit> snTransHistAuditList;

    public List<GSerialAssignAudit> getgSerialAssignAuditList() {
        return gSerialAssignAuditList;
    }

    public void setgSerialAssignAuditList(List<GSerialAssignAudit> gSerialAssignAuditList) {
        this.gSerialAssignAuditList = gSerialAssignAuditList;
    }

    public List<SnTransCurrAudit> getSnTransCurrAuditList() {
        return snTransCurrAuditList;
    }

    public void setSnTransCurrAuditList(List<SnTransCurrAudit> snTransCurrAuditList) {
        this.snTransCurrAuditList = snTransCurrAuditList;
    }

    public List<SnTransHistAudit> getSnTransHistAuditList() {
        return snTransHistAuditList;
    }

    public void setSnTransHistAuditList(List<SnTransHistAudit> snTransHistAuditList) {
        this.snTransHistAuditList = snTransHistAuditList;
    }
    
}
