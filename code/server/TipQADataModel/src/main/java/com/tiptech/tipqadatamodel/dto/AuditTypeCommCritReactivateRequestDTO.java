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
public class AuditTypeCommCritReactivateRequestDTO {
    private String auditTypeCode;
    private List<Long> typeCritPks;
    
    public AuditTypeCommCritReactivateRequestDTO() {}
    
    public AuditTypeCommCritReactivateRequestDTO(String auditTypeCode, List<Long> typeCritPks) {
        this.auditTypeCode = auditTypeCode;
        this.typeCritPks = typeCritPks;
    }

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }

    public List<Long> getTypeCritPks() {
        return typeCritPks;
    }

    public void setTypeCritPks(List<Long> typeCritPks) {
        this.typeCritPks = typeCritPks;
    }
    
}
