/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GUiElementsData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class CustomElementGetSaveDataResponseDTO extends BaseDTO {
    
    private List<GUiElementsData> customElementsData;

    public List<GUiElementsData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<GUiElementsData> customElementsData) {
        this.customElementsData = customElementsData;
    }
    
}
