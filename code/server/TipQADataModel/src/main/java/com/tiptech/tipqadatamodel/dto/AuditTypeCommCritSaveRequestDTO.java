/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author pkk
 */
public class AuditTypeCommCritSaveRequestDTO {
    private String auditTypeCode;
    private List<AuditTypeCommonCritDTO>  amTypeCrit;
    
    public AuditTypeCommCritSaveRequestDTO() {}
    
    public AuditTypeCommCritSaveRequestDTO(String auditType, List<AuditTypeCommonCritDTO> items) {
        this.auditTypeCode = auditType;
        this.amTypeCrit = items;
    }

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }

    public List<AuditTypeCommonCritDTO> getAmTypeCrit() {
        return amTypeCrit;
    }

    public void setAmTypeCrit(List<AuditTypeCommonCritDTO> amTypeCrit) {
        this.amTypeCrit = amTypeCrit;
    }
    
}
