// LINT_TAG C7C3765A6AF0E66B3BF108358C17D55C77CCEFE618CD959D6041999B1BA08614
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmePreventionControl;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class PreventionControlUpdateRequestDTO extends BaseRequestDTO{
    private FmePreventionControl preventionControl;
    private Boolean isNew;
    private boolean reactivate;

    public FmePreventionControl getPreventionControl() {
        return preventionControl;
    }

    public void setPreventionControl(FmePreventionControl preventionControl) {
        this.preventionControl = preventionControl;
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
