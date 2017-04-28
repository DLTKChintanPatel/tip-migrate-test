/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AuditListResponseDTO {
    
    List<AuditListResponseDTO> auditResponseDTO;

    public List<AuditListResponseDTO> getAuditResponseDTO() {
        return auditResponseDTO;
    }

    public void setAuditResponseDTO(List<AuditListResponseDTO> auditResponseDTO) {
        this.auditResponseDTO = auditResponseDTO;
    }
}
