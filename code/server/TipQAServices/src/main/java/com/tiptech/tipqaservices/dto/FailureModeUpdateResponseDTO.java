// LINT_TAG 11F2972F58AAAD07EC8304DC90BAC1D0A5784039C5A90DA645B1067E91E5C208
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeFailureMode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class FailureModeUpdateResponseDTO extends BaseDTO{
    private FmeFailureMode failureMode;

    public FmeFailureMode getFailureMode() {
        return failureMode;
    }

    public void setFailureMode(FmeFailureMode failureMode) {
        this.failureMode = failureMode;
    }
}
