// LINT_TAG 6BAF8C3DB1F94AC4641B5A3CB50904C9DA7226FF882791EF0091DA62841AACC4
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
