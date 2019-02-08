// LINT_TAG CEF5B55FDBB9D8675EED297D5218FEC8912D853F64F16A87B70E73238FCCBDBE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class CustomElementResponseDTO extends BaseDTO {
    
    private CustomElementDTO customElement;

    public CustomElementDTO getCustomElement() {
        return customElement;
    }

    public void setCustomElement(CustomElementDTO customElement) {
        this.customElement = customElement;
    }

    @Override
    public String toString() {
        return "CustomElementResponseDTO{" + "customElement=" + customElement + '}';
    }
    

}
