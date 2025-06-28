// LINT_TAG C7D46F044AEEAFDA941672F14FE92CF0F07AB369296C9BB34A3E41911FE8BD73
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AssetHistoryGTypeGroupDTO {
    private String gType;
    List<AssetHistoryTransactionGroupDTO> assetHistoryTransactionResult;

    public AssetHistoryGTypeGroupDTO(String gType, List<AssetHistoryTransactionGroupDTO> assetHistoryTransactionResult) {
        this.gType = gType;
        this.assetHistoryTransactionResult = assetHistoryTransactionResult;
    }

    public AssetHistoryGTypeGroupDTO() {
    }

    public String getgType() {
        return gType;
    }

    public void setgType(String gType) {
        this.gType = gType;
    }

    public List<AssetHistoryTransactionGroupDTO> getAssetHistoryTransactionResult() {
        return assetHistoryTransactionResult;
    }

    public void setAssetHistoryTransactionResult(List<AssetHistoryTransactionGroupDTO> assetHistoryTransactionResult) {
        this.assetHistoryTransactionResult = assetHistoryTransactionResult;
    }

}
