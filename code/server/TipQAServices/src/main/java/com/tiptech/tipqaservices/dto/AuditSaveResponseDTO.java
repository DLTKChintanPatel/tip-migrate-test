// LINT_TAG 8CA58660CE16E3A9E16A2074296158C247923DD08426B19836BA25187E58337F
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
    // Issue 2407204: Return updated version after successful save
    private Long version;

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

    public Long getVersion() {
        return version;
    }

    public void setVersion(Long version) {
        this.version = version;
    }

    @Override
    public String toString() {
        return "AuditSaveResponseDTO{" + "isSuccess=" + isSuccess + ", amResult=" + amResult + '}';
    }
    
    
}
