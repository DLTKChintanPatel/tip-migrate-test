// LINT_TAG 851ED55FFB2A3CDB52186AC71F393B56AED55548B8CB4675947A366D21F1AACB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class TCMInventoryListFindFormResponseDTO extends BaseDTO {
    private List<TCMInventoryListFindFormRecordDTO> inventoryList;

    public TCMInventoryListFindFormResponseDTO() {
    }
    
    public TCMInventoryListFindFormResponseDTO(List<TCMInventoryListFindFormRecordDTO> inventoryList) {
        this.inventoryList = inventoryList;
    }

    public List<TCMInventoryListFindFormRecordDTO> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<TCMInventoryListFindFormRecordDTO> inventoryList) {
        this.inventoryList = inventoryList;
    }
}
