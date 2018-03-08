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

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
//        if (this.getBusinessUnit() == null) {
//            String message = "Work Order Operation request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
//            throw new IllegalArgumentException(message);            
//        }
        if (this.getAssetUsages() == null) {
            String message = "Asset Usage Save request expects a value for the following : \nReceived the values :\nAsset Usages : " + getAssetUsages();
            throw new IllegalArgumentException(message);              
        }
        result = true;

        return result;
    }
}
