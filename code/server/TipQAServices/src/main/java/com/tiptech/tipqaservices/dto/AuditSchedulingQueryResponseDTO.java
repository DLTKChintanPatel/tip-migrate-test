/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingListResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AuditSchedulingQueryResponseDTO extends BaseDTO{
    List<AuditSchedulingListResponseDTO> auditSchedulingListResponse;

    public List<AuditSchedulingListResponseDTO> getAuditSchedulingListResponse() {
        return auditSchedulingListResponse;
    }

    public void setAuditSchedulingListResponse(List<AuditSchedulingListResponseDTO> auditSchedulingListResponse) {
        this.auditSchedulingListResponse = auditSchedulingListResponse;
    }
     
    
}
