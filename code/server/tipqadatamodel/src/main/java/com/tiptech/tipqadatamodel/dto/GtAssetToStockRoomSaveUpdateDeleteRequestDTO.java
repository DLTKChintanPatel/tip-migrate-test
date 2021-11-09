// LINT_TAG BCB32383BFBF6BF57A0738A18FE2036C22F42091692244452536699A2AEF9A19
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GtAssetToStockRoomSaveUpdateDeleteRequestDTO extends BaseDTO {
    private boolean deleting;
    private boolean creating;
    private boolean updating;
    private String toolNum;
    private List<GtAssetToStockRoomDTO> assetToStockRoomLocationList;

    public boolean isDeleting() {
        return deleting;
    }

    public void setDeleting(boolean deleting) {
        this.deleting = deleting;
    }

    public boolean isCreating() {
        return creating;
    }

    public void setCreating(boolean creating) {
        this.creating = creating;
    }

    public boolean isUpdating() {
        return updating;
    }

    public void setUpdating(boolean updating) {
        this.updating = updating;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public List<GtAssetToStockRoomDTO> getAssetToStockRoomLocationList() {
        return assetToStockRoomLocationList;
    }

    public void setAssetToStockRoomLocationList(List<GtAssetToStockRoomDTO> assetToStockRoomLocationList) {
        this.assetToStockRoomLocationList = assetToStockRoomLocationList;
    }
}
