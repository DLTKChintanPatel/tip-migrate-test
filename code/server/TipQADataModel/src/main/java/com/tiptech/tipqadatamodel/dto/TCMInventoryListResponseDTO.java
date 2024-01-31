// LINT_TAG F0C426B73633808CA263A8F1B4BDD5B67260D97E6F53E02D711F7FA21AE41207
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
public class TCMInventoryListResponseDTO extends BaseDTO {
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
