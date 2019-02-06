/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class AuditSaveResponseDTO extends BaseDTO{
    
    private Boolean isSuccess;
    private AmResult amResult;

    public Boolean getIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(Boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public AmResult getAmResult() {
        return amResult;
    }

    public void setAmResult(AmResult amResult) {
        this.amResult = amResult;
    }

    @Override
    public String toString() {
        return "AuditSaveResponseDTO{" + "isSuccess=" + isSuccess + ", amResult=" + amResult + '}';
    }
    
    
}
