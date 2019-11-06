// LINT_TAG 524B99A9EDDCFF2D8DBD030DA7884DC0A96C74E399179286DFA31FF24452D296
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
