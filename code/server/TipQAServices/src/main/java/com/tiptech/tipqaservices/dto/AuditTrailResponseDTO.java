/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class AuditTrailResponseDTO extends BaseDTO{
    
    public List<AuditTrailRecordDTO> auditTrailRecords;

    public List<AuditTrailRecordDTO> getAuditTrailRecords() {
        return auditTrailRecords;
    }

    public void setAuditTrailRecords(List<AuditTrailRecordDTO> auditTrailRecords) {
        this.auditTrailRecords = auditTrailRecords;
    }

}
