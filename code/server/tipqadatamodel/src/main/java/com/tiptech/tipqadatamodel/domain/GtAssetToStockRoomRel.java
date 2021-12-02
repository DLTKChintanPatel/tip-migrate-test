// LINT_TAG D434F083D6E9FADA4EDDE40393422163FC00FD453A234878D1B8D016FDD72F2B
package com.tiptech.tipqadatamodel.domain;

public class GtAssetToStockRoomRel {
    private long gtAssetToStockRoomRelPk;
    private String toolNum;
    private String location;
    private String gtype;
    private String stockRoom;
    private String businessUnit;

    public long getGtAssetToStockRoomRelPk() {
        return gtAssetToStockRoomRelPk;
    }

    public void setGtAssetToStockRoomRelPk(long gtAssetToStockRoomRelPk) {
        this.gtAssetToStockRoomRelPk = gtAssetToStockRoomRelPk;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
