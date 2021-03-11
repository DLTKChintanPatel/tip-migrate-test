// LINT_TAG 6A03140A83062A7491E59A3D9BC6A4482B9A538ACBA1B915E5666BBF85FF3F46
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class FailureModeListRequestDTO extends BaseRequestDTO{
    private String failureMode;
    private String failureModeDesc;

    public String getFailureMode() {
        return failureMode;
    }

    public void setFailureMode(String failureMode) {
        this.failureMode = failureMode;
    }

    public String getFailureModeDesc() {
        return failureModeDesc;
    }

    public void setFailureModeDesc(String failureModeDesc) {
        this.failureModeDesc = failureModeDesc;
    }
}
