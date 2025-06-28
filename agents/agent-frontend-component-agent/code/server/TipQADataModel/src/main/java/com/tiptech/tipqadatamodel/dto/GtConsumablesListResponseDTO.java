// LINT_TAG 952FEF560BCCB9B7F3C41E7EF0DCD5D67616BF21DA50030825BF0EED920E8263
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtConsumables;

import java.util.List;

public class GtConsumablesListResponseDTO extends BaseDTO {
    private List<GtConsumables> consumableItemList;

    public List<GtConsumables> getConsumableItemList() {
        return consumableItemList;
    }

    public void setConsumableItemList(List<GtConsumables> consumableItemList) {
        this.consumableItemList = consumableItemList;
    }
}
