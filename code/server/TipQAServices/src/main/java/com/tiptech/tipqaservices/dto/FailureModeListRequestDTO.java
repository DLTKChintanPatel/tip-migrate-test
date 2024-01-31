// LINT_TAG EE323D108215535B0C3FCEB3A9624C92F36A99A744D1DAF8B536BAB29EE43B27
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

    public String getFailureMode() {
        return failureMode;
    }

    public void setFailureMode(String failureMode) {
        this.failureMode = failureMode;
    }
}
