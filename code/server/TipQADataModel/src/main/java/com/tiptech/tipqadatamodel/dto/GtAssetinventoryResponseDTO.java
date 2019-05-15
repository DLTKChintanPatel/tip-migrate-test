// LINT_TAG 61A48B433AC596843C6FC7962640745A7FD8D9C92F05A6125B524A87378D3258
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
