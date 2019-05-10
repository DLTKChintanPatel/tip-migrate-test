// LINT_TAG 7B3682DC362D30A53821E6B0B02E073F1D6E3404ABECA54FD61223AAF8FD4D81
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
