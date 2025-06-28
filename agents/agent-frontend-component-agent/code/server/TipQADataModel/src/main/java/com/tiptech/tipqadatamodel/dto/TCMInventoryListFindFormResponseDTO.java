// LINT_TAG 4E4E201D13F9C73527BDE1AAA673615307FAAB3C714A61F5BA7142525719195C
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
