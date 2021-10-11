// LINT_TAG 5CC32D74AD45AB73ADEFFE2A5CD059F8B19E33E9C32D4DE9F768E0608CE2884B
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtConsumables;

public class GtConsumablesSaveUpdateRequestDTO extends BaseRequestDTO {
    private GtConsumables consumableItem;

    public GtConsumables getConsumableItem() {
        return consumableItem;
    }

    public void setConsumableItem(GtConsumables consumableItem) {
        this.consumableItem = consumableItem;
    }
}
