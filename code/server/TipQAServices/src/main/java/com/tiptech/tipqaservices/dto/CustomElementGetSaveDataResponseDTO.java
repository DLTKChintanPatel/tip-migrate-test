// LINT_TAG F8C7B2CA40C0C1F89239A2743FA6DFEB8DA8E25FFC99AB3A250D24EFDDA5F537
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnAssetCustomData;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class CustomElementGetSaveDataResponseDTO extends BaseDTO {
    
    private List<SnCustomData> customElementsData;
    private List<SnAssetCustomData> assetCustomData;

    public List<SnCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<SnCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public List<SnAssetCustomData> getAssetCustomData() {
        return assetCustomData;
    }

    public void setAssetCustomData(List<SnAssetCustomData> assetCustomData) {
        this.assetCustomData = assetCustomData;
    }

}
