// LINT_TAG E1838174290E16A6D6D1DB0C8C831B7E6AD5F08AAFE7C982FB4B8BBB0990EAA5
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
    private boolean reactivate;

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

    public boolean isReactivate() {
        return reactivate;
    }

    public void setReactivate(boolean reactivate) {
        this.reactivate = reactivate;
    }
}
