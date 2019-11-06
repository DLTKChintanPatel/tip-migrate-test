// LINT_TAG 7DD8937E6D6182A3B089960AD43BDB09D008DE081F90F5B32767B74FCE674217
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
