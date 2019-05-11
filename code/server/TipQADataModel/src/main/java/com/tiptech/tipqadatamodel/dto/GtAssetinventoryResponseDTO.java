// LINT_TAG 7B9934C557E5AC33E0B73248407D18AF31EFBE6BCBD264D3ED0C27953843186A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class GtAssetinventoryResponseDTO extends BaseDTO{
    private List<assetInventoryDTO> inventoryList;

    public List<assetInventoryDTO> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<assetInventoryDTO> inventoryList) {
        this.inventoryList = inventoryList;
    }
}
