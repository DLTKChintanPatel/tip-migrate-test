// LINT_TAG 8C8B50BF9DB709603AE1DC22E9C6EDC713EA81EF5866410C0053942E3E0CCE15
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

}
