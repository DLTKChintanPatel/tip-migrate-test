// LINT_TAG D376CCDB18AA7D75741B91DFA19F366B7B7B499EDE7DC925220D0CBEB655BBC7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeFailureMode;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class FailureModeUpdateRequestDTO extends BaseRequestDTO{
    private FmeFailureMode failureMode;
    private Boolean isNew;

    public FmeFailureMode getFailureMode() {
        return failureMode;
    }

    public void setFailureMode(FmeFailureMode failureMode) {
        this.failureMode = failureMode;
    }

    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }

}
