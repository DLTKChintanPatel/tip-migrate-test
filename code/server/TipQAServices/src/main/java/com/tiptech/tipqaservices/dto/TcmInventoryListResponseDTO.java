// LINT_TAG 3AE2886433A5E6BB2DC73F39512B6C0EC17F59ABEF32ABCC380A940C19C381F6
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class TcmInventoryListResponseDTO extends BaseDTO {

    private List<TcmInventory> inventoryList;

    public TcmInventoryListResponseDTO() {
    }

    public List<TcmInventory> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<TcmInventory> inventoryList) {
        this.inventoryList = inventoryList;
    }
}
