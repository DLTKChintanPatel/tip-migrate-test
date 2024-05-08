/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author mob
 */
public class AssetUsageSaveRequestListDTO extends BaseDTO {
    
    private List<RecordToolUsageRequestDTO> assetUsages;
    //private List<AssetUsageSaveRequestDTO> assetUsages;

    public List<RecordToolUsageRequestDTO> getAssetUsages() {
        return assetUsages;
    }

    public void setAssetUsages(List<RecordToolUsageRequestDTO> assetUsages) {
        this.assetUsages = assetUsages;
    }

    
}
