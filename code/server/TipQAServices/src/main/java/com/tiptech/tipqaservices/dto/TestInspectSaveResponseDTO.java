//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class TestInspectSaveResponseDTO extends BaseDTO{
    private Long failureSn; 
    private Long failureGrouping;

    public Long getFailureSn() {
        return failureSn;
    }

    public void setFailureSn(Long failureSn) {
        this.failureSn = failureSn;
    }

    public Long getFailureGrouping() {
        return failureGrouping;
    }

    public void setFailureGrouping(Long failureGrouping) {
        this.failureGrouping = failureGrouping;
    }
    
    
}
