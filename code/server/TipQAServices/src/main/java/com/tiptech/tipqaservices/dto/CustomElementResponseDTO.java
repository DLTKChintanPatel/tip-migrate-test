// LINT_TAG 46C72113D2E791957DD27F308F1E9CFBE7BE43F5F3B181A3E80011B3F47F4F42
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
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
