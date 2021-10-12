// LINT_TAG 15E2EFEB23B1424A947EF75C42850AAB6E2411F892F78509D17D3656BD3C00C5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtInventory;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class GtInventoryListResponseDTO extends BaseDTO {
    private List<GtInventory> consumableInventoryList;

    public List<GtInventory> getConsumableInventoryList() {
        return consumableInventoryList;
    }

    public void setConsumableInventoryList(List<GtInventory> consumableInventoryList) {
        this.consumableInventoryList = consumableInventoryList;
    }
}
