// LINT_TAG C6770806BD0DF18B2A768C3E7CDE501AED406C76BF68D4690066240FACE3EC66
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class WoOperationStepCompletionQtyUpdateResponseDTO extends BaseDTO{
    private boolean isWorkOrderComplete;
    private boolean isStepComplete;
    private String woCloseVerificationMsg;

    public WoOperationStepCompletionQtyUpdateResponseDTO() {
    }

    public boolean isIsStepComplete() {
        return isStepComplete;
    }

    public void setIsStepComplete(boolean isStepComplete) {
        this.isStepComplete = isStepComplete;
    }

    public boolean isIsWorkOrderComplete() {
        return isWorkOrderComplete;
    }

    public void setIsWorkOrderComplete(boolean isWorkOrderComplete) {
        this.isWorkOrderComplete = isWorkOrderComplete;
    }

    public String getWoCloseVerificationMsg() {
        return woCloseVerificationMsg;
    }

    public void setWoCloseVerificationMsg(String woCloseVerificationMsg) {
        this.woCloseVerificationMsg = woCloseVerificationMsg;
    }
}
