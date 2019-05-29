// LINT_TAG 3533328CF4D15C16B450CEA2E56BD9FFFF8B96AA9A25ED4078D8DA43EE5408A0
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
