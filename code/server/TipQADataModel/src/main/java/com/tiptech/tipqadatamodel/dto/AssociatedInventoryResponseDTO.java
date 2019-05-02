// LINT_TAG 33C4D0FD4059C7084EE31E001B8A14A3AFB28D8B52949194773E82E90DDD235F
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
