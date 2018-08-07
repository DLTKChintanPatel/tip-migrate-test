// LINT_TAG 95943436E6484F6CABE1BCD433D57588EF38A2B5D91359B55C587F34BA0EDAA0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class FindCustomElementsResponseDTO extends BaseDTO{
    
    private List<CustomElementDTO> customElements;

    public List<CustomElementDTO> getCustomElements() {
        return customElements;
    }

    public void setCustomElements(List<CustomElementDTO> customElements) {
        this.customElements = customElements;
    }
    
}
