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
 * @author Dhaivat
 */
public class HandHeldUpdateLocationAndCheckOutResponseDTO extends BaseDTO{
    private Boolean isAssetUpdated;
    private List<String> assetsFailedList;
    
    public Boolean getIsAssetUpdated() {
        return isAssetUpdated;
    }

    public void setIsAssetUpdated(Boolean isAssetUpdated) {
        this.isAssetUpdated = isAssetUpdated;
    }

    public List<String> getAssetsFailedList() {
        return assetsFailedList;
    }

    public void setAssetsFailedList(List<String> assetsFailedList) {
        this.assetsFailedList = assetsFailedList;
    }

}
