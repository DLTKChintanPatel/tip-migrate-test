// LINT_TAG 856599C78BF944444DE274A98A2311E5F0322A05BFAE745EA72E3796FA0A589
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
