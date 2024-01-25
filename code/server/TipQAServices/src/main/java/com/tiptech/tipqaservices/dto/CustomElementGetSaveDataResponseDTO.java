// LINT_TAG 762D45223FF6579D6C645DC4172F71C5DF7D2BE0D79CD37BE82E7CDA2F278241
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
