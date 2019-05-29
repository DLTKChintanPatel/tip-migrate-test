// LINT_TAG 25EEA9C7DB5601D0BF8002DBBD153961A1300D5F5E9202FE703D9084FB45C020
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rafiul
 */
public class AssociatedInventoryResponseDTO extends BaseDTO{
    private List<AssociatedInventoryRecordDTO> inventoryList;

    public AssociatedInventoryResponseDTO() {
    }

    public AssociatedInventoryResponseDTO(List<AssociatedInventoryRecordDTO> inventoryList) {
        this.inventoryList = inventoryList;
    }

    public List<AssociatedInventoryRecordDTO> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<AssociatedInventoryRecordDTO> inventoryList) {
        this.inventoryList = inventoryList;
    }   
}
