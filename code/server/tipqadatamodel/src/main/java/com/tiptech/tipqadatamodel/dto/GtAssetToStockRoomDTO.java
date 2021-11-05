// LINT_TAG 5EDF28EF0EB2B4965E4B79FFAB3B60C8329E9CD5C73D6856C27604566CB4923E
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtLocation;

public class GtAssetToStockRoomDTO extends GtLocation {
    private long gtAssetToStockRoomRelPk;

    public long getGtAssetToStockRoomRelPk() {
        return gtAssetToStockRoomRelPk;
    }

    public void setGtAssetToStockRoomRelPk(long gtAssetToStockRoomRelPk) {
        this.gtAssetToStockRoomRelPk = gtAssetToStockRoomRelPk;
    }

}
