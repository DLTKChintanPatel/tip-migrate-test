// LINT_TAG 6238F11EDC0B09E0280E217C18D5E25B599C86E97151E97548B7021FFC2462F5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AssetHistoryFactoryCodeDTO {
    private String gfactoryCode;
    List<AssetHistoryWorkCenterDTO> assetHistoryWorkCenterList;

    public AssetHistoryFactoryCodeDTO() {
    }

    public AssetHistoryFactoryCodeDTO(String gfactoryCode, List<AssetHistoryWorkCenterDTO> assetHistoryWorkCenterList) {
        this.gfactoryCode = gfactoryCode;
        this.assetHistoryWorkCenterList = assetHistoryWorkCenterList;
    }

    public String getGfactoryCode() {
        return gfactoryCode;
    }

    public void setGfactoryCode(String gfactoryCode) {
        this.gfactoryCode = gfactoryCode;
    }

    public List<AssetHistoryWorkCenterDTO> getAssetHistoryWorkCenterList() {
        return assetHistoryWorkCenterList;
    }

    public void setAssetHistoryObjList(List<AssetHistoryWorkCenterDTO> assetHistoryObjList) {
        this.assetHistoryWorkCenterList = assetHistoryObjList;
    }
    
}
