// LINT_TAG E8DA3F428A00A7BD2FAE8E1F71DBA47BA7A98A8FFA4E91C8080B9E0CCD90435F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AssetHistoryGTypeDTO {

    private String gType;
    private List<AssetHistoryFactoryCodeDTO> assetHistoryFactoryCodeList;

    public AssetHistoryGTypeDTO() {
    }

    public AssetHistoryGTypeDTO(String gType, List<AssetHistoryFactoryCodeDTO> assetHistoryFactoryCodeList) {
        this.gType = gType;
        this.assetHistoryFactoryCodeList = assetHistoryFactoryCodeList;
    }

    public String getgType() {
        return gType;
    }

    public void setgType(String gType) {
        this.gType = gType;
    }

    public List<AssetHistoryFactoryCodeDTO> getAssetHistoryFactoryCodeList() {
        return assetHistoryFactoryCodeList;
    }

    public void setAssetHistoryObj(List<AssetHistoryFactoryCodeDTO> assetHistoryObj) {
        this.assetHistoryFactoryCodeList = assetHistoryObj;
    }
}
