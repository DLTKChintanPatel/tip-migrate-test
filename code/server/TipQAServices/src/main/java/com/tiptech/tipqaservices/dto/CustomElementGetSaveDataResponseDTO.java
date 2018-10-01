// LINT_TAG E6C9923E952389EF40246D56D572A414CFEFF30855F1064024BA8157FA79247
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class CustomElementGetSaveDataResponseDTO extends BaseDTO {
    
    private List<SnCustomData> customElementsData;

    public List<SnCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<SnCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }

}
