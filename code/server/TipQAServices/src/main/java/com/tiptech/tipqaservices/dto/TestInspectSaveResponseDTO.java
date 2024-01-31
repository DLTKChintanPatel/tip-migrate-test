// LINT_TAG 1FD89B8C56CFFB158FD580E1F1CD83B5553EAF0477877C111C39C0BD73C6F0B1
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class TestInspectSaveResponseDTO extends BaseDTO{
    private Long failureSn; 
    private Long failureGrouping;
    // if the operation step related to inspection is last step and step is going to complete for this save
    // and Work order close verification failed then it will contains the failure message
    private String woCloseVerificationMsg;
    private boolean allOpStepsCompleted;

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

    public boolean isAllOpStepsCompleted() {
        return allOpStepsCompleted;
    }

    public void setAllOpStepsCompleted(boolean allOpStepsCompleted) {
        this.allOpStepsCompleted = allOpStepsCompleted;
    }
}
