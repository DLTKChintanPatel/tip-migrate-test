// LINT_TAG 4EA8138DC68583F6A168BF3C42E5AB56C221B38398DB361F98541130276FDB02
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
