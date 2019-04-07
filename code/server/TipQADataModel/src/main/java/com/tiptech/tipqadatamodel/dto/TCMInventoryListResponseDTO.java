// LINT_TAG 699151208B5E0FFFCC1820E59515A66D16B06DB1BB09BE1E1A64A1008A67336A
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
public class TCMInventoryListResponseDTO extends BaseDTO{
    private List<TCMInventoryRecordDTO> inventoryRecords;

    public TCMInventoryListResponseDTO() {
    }

    public TCMInventoryListResponseDTO(List<TCMInventoryRecordDTO> inventoryRecords) {
        this.inventoryRecords = inventoryRecords;
    }

    public List<TCMInventoryRecordDTO> getInventoryRecords() {
        return inventoryRecords;
    }

    public void setInventoryRecords(List<TCMInventoryRecordDTO> inventoryRecords) {
        this.inventoryRecords = inventoryRecords;
    }
}
