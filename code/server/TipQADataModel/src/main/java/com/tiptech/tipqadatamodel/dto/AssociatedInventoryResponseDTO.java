// LINT_TAG 8173D46787A3F9994C2FFE91584BD0CD3970AA5407A20D804B1EF1B7CD309CFF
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
