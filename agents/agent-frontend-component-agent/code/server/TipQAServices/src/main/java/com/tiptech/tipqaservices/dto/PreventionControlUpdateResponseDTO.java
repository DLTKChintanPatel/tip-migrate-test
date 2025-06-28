// LINT_TAG D11243922656A64A97DFC4AC9CB3E4722A9A314215B8C7F7E94A1574C361497F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmePreventionControl;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class PreventionControlUpdateResponseDTO extends BaseDTO{
    private FmePreventionControl preventionControl;

    public FmePreventionControl getPreventionControl() {
        return preventionControl;
    }

    public void setPreventionControl(FmePreventionControl preventionControl) {
        this.preventionControl = preventionControl;
    }
}
