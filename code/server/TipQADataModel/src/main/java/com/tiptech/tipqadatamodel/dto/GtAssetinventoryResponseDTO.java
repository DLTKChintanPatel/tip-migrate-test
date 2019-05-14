// LINT_TAG C74FF47FD3A7A156AE3989C70B6F26C611A7E200365A7E3EA36D85FB43FA851F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import java.util.List;

/**
 *
 * @author rs
 */
public class GtAssetinventoryResponseDTO extends BaseDTO{
    private List<assetInventoryDTO> inventoryList;
    private List<GtMaster> gtMasterList;

    public List<GtMaster> getGtMasterList() {
        return gtMasterList;
    }

    public void setGtMasterList(List<GtMaster> gtMasterList) {
        this.gtMasterList = gtMasterList;
    }
    
    public List<assetInventoryDTO> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<assetInventoryDTO> inventoryList) {
        this.inventoryList = inventoryList;
    }
}
