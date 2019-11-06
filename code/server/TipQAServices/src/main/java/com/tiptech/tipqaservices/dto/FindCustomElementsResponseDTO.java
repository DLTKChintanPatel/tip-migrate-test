// LINT_TAG 840BA50D51DD5EBB7461062C437FE8D9F999439B1BE4780F7880EE31077C1737
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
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
