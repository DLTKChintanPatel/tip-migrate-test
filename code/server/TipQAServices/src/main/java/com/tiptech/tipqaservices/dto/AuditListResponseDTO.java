// LINT_TAG 6C304EB91125BEE8D3FCDD33B8A5E30917793892E44152FFB3EEA6BE3460DE58
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AuditListResultDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AuditListResponseDTO extends BaseDTO{
    
    List<AuditListResultDTO> auditResponseDTO;
    private Long totalCount;

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }

    public List<AuditListResultDTO> getAuditResponseDTO() {
        return auditResponseDTO;
    }

    public void setAuditResponseDTO(List<AuditListResultDTO> auditResponseDTO) {
        this.auditResponseDTO = auditResponseDTO;
    }

    @Override
    public String toString() {
        return "AuditListResponseDTO{" + "auditResponseDTO=" + auditResponseDTO + '}';
    }
    

}
