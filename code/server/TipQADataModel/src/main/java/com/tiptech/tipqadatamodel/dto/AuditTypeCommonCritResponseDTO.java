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
public class AuditTypeCommonCritResponseDTO extends BaseDTO {
    private List<AuditTypeCommonCritDTO>  amTypeCrit;
    
    public AuditTypeCommonCritResponseDTO() {}
    
    public AuditTypeCommonCritResponseDTO(List<AuditTypeCommonCritDTO>  amTypeCrit) {
        this.amTypeCrit = amTypeCrit;
    }

    public List<AuditTypeCommonCritDTO> getAmTypeCrit() {
        return amTypeCrit;
    }

    public void setAmTypeCrit(List<AuditTypeCommonCritDTO> amTypeCrit) {
        this.amTypeCrit = amTypeCrit;
    }   
    
}
