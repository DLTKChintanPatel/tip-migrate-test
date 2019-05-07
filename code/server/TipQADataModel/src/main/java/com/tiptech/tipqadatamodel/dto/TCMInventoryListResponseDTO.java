// LINT_TAG 37D479701000818F29F4284F8E94CB7D609AF5D4BF788B88127213AEF3011CF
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
