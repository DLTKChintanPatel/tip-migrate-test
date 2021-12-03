// LINT_TAG 9681E2CED4FBF2E047056719E64BD3E04F90BBF7B2C0C1463FD520667918C8C
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GtAssetToStockRoomResponseDTO extends BaseDTO {

    private List<GtAssetToStockRoomDTO> gtAssetToStockRoomList;

    public List<GtAssetToStockRoomDTO> getGtAssetToStockRoomList() {
        return gtAssetToStockRoomList;
    }

    public void setGtAssetToStockRoomList(List<GtAssetToStockRoomDTO> gtAssetToStockRoomList) {
        this.gtAssetToStockRoomList = gtAssetToStockRoomList;
    }
}
