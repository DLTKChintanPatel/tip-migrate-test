// LINT_TAG 2E11CEC7EA72D171A9904DE0E6FDFFF9B63EFB1E786B512F12B58B6ACB27466A
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import java.util.List;

public class GtInactiveToolsResponseDTO extends BaseDTO {
    private String toolType;
    private String stockRoom;
    private String toolStatus;
    private List<GtMaster> gtList;

    public GtInactiveToolsResponseDTO() {
    }

    public GtInactiveToolsResponseDTO(String toolType, String stockRoom, String toolStatus, List<GtMaster> gtList) {
        this.toolType = toolType;
        this.stockRoom = stockRoom;
        this.toolStatus = toolStatus;
        this.gtList = gtList;
    }

    public String getToolType() {
        return toolType;
    }

    public void setToolType(String toolType) {
        this.toolType = toolType;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getToolStatus() {
        return toolStatus;
    }

    public void setToolStatus(String toolStatus) {
        this.toolStatus = toolStatus;
    }

    public List<GtMaster> getGtList() {
        return gtList;
    }

    public void setGtList(List<GtMaster> gtList) {
        this.gtList = gtList;
    }
}
