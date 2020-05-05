// LINT_TAG F8C140FB303BEB25D7B5270E01B773B713615B9FB65CCE66BB570F8BF5170545
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class TestInspectSaveResponseDTO extends BaseDTO{
    private Long failureSn; 
    private Long failureGrouping;
    // if the operation step related to inspection is last step and step is going to complete for this save
    // and Work order close verification failed then it will contains the failure message
    private String woCloseVerificationMsg;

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

    public String getWoCloseVerificationMsg() {
        return woCloseVerificationMsg;
    }

    public void setWoCloseVerificationMsg(String woCloseVerificationMsg) {
        this.woCloseVerificationMsg = woCloseVerificationMsg;
    }
}
