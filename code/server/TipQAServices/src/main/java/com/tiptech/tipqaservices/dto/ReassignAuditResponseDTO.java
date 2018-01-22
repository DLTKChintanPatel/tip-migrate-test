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
 * @author Paul
 */
public class ReassignAuditResponseDTO extends BaseDTO {
    
    private Boolean isSuccess;
    private AmRecord amRecord;
    
    public ReassignAuditResponseDTO() {}

    public Boolean getIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(Boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public AmRecord getAmRecord() {
        return amRecord;
    }

    public void setAmRecord(AmRecord amRecord) {
        this.amRecord = amRecord;
    }
    
}
