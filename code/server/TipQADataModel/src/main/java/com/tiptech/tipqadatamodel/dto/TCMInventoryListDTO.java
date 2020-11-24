// LINT_TAG CDFCAF30F9F9A191BD1F30ED3707BD5315A9BDCF5FCD00045F83DA20F38FB457
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TcmInventory;

import java.util.List;

public class TCMInventoryListDTO extends BaseDTO{
    private List<TcmInventory> inventoryList;

    public TCMInventoryListDTO() {
    }

    public TCMInventoryListDTO(List<TcmInventory> inventoryList) {
        this.inventoryList = inventoryList;
    }

    public List<TcmInventory> getInventoryLists() {
        return inventoryList;
    }

    public void setInventoryList(List<TcmInventory> inventoryList) {
        this.inventoryList = inventoryList;
    }
}
