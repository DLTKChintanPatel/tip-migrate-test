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
public class AssetSaveResponseDTO extends BaseDTO {
    
    private boolean isAssetUpdated;
    private List<String> assetsFailedList;

    public boolean getIsAssetUpdated() {
        return isAssetUpdated;
    }

    public void setIsAssetUpdated(boolean isAssetUpdated) {
        this.isAssetUpdated = isAssetUpdated;
    }

    public List<String> getAssetsFailedList() {
        return assetsFailedList;
    }

    public void setAssetsFailedList(List<String> assetsFailedList) {
        this.assetsFailedList = assetsFailedList;
    }
    
}
