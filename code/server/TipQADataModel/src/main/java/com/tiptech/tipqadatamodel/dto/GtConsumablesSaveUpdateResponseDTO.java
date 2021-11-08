// LINT_TAG 401183DDF9023A47714778C56B39670183F778A9C32A1B12AE3979B7F4235FF1
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtConsumables;

public class GtConsumablesSaveUpdateResponseDTO extends BaseDTO {
    private GtConsumables consumableItem;

    public GtConsumables getConsumableItem() {
        return consumableItem;
    }

    public void setConsumableItem(GtConsumables consumableItem) {
        this.consumableItem = consumableItem;
    }
}
