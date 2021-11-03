// LINT_TAG 3B1DEE7FD5E549EDDD67D487622094856CC3148B2960798D0FC23713C1184114
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtInventory;

public class GtInventorySaveUpdateResponseDTO extends BaseDTO {
    private GtInventory consumableInventory;

    public GtInventory getConsumableInventory() {
        return consumableInventory;
    }

    public void setConsumableInventory(GtInventory consumableInventory) {
        this.consumableInventory = consumableInventory;
    }
}
