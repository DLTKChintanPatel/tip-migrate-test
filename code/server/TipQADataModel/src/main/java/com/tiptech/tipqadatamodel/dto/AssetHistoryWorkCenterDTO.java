// LINT_TAG EEB30250B75825FD1BB60F10CF85F997AB0E0B0358D65C30CC0AB5F12FF53C92
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AssetHistoryWorkCenterDTO {
     private String gWorkCenter;
     List<AssetHistoryTransactionDTO> assetHistoryTransactionList;

    public AssetHistoryWorkCenterDTO() {
    }

    public AssetHistoryWorkCenterDTO(String gWorkCenter, List<AssetHistoryTransactionDTO> assetHistoryTransactionList) {
        this.gWorkCenter = gWorkCenter;
        this.assetHistoryTransactionList = assetHistoryTransactionList;
    }

    public String getgWorkCenter() {
        return gWorkCenter;
    }

    public void setgWorkCenter(String gWorkCenter) {
        this.gWorkCenter = gWorkCenter;
    }
    public List<AssetHistoryTransactionDTO> getAssetHistoryTransactionList() {
        return assetHistoryTransactionList;
    }

    public void setAssetHistoryObjEmployeeDTO(List<AssetHistoryTransactionDTO> assetHistoryObjEmployeeDTO) {
        this.assetHistoryTransactionList = assetHistoryObjEmployeeDTO;
    }
     
}
