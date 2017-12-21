/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmAuditToCrit;
import java.util.List;

/**
 *
 * @author pkk
 */
public class AuditTypeCommonCritResponseDTO extends BaseDTO {
    private List<AmAuditToCrit>  auditTypeToCommonCritList;

    public List<AmAuditToCrit> getAuditTypeToCommonCritList() {
        return auditTypeToCommonCritList;
    }

    public void setAuditTypeToCommonCritList(List<AmAuditToCrit> auditTypeToCommonCritList) {
        this.auditTypeToCommonCritList = auditTypeToCommonCritList;
    }
    
    
    
}
