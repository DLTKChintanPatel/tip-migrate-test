/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class CreateOrUpdateAuditRequestDTO extends BaseDTO{
    private AmRecord amRecord;
    private boolean isAuditUpdating;
    private boolean isAuditCreating;
    private AuditIdentificationResponseDTO auditIdentificationData;

    public AmRecord getAmRecord() {
        return amRecord;
    }

    public void setAmRecord(AmRecord amRecord) {
        this.amRecord = amRecord;
    }

    public boolean isIsAuditUpdating() {
        return isAuditUpdating;
    }

    public void setIsAuditUpdating(boolean isAuditUpdating) {
        this.isAuditUpdating = isAuditUpdating;
    }

    public boolean isIsAuditCreating() {
        return isAuditCreating;
    }

    public void setIsAuditCreating(boolean isAuditCreating) {
        this.isAuditCreating = isAuditCreating;
    }

    public AuditIdentificationResponseDTO getAuditIdentificationData() {
        return auditIdentificationData;
    }

    public void setAuditIdentificationData(AuditIdentificationResponseDTO auditIdentificationData) {
        this.auditIdentificationData = auditIdentificationData;
    }
    
    
}
