// LINT_TAG D434F083D6E9FADA4EDDE40393422163FC00FD453A234878D1B8D016FDD72F2B
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "GT_ASSET_TO_STOCK_ROOM_REL")
public class GtAssetToStockRoomRel {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "GT_ASSET_TO_STOCK_ROOM_REL_PK")
    private long gtAssetToStockRoomRelPk;
    @Column(name = "TOOL_NUM", nullable = false, length = 32)
    private String toolNum;
    @Column(name = "LOCATION", nullable = false, length = 25)
    private String location;
    @Column(name = "GTYPE", nullable = false, length = 4)
    private String gtype;
    @Column(name = "STOCK_ROOM", nullable = false, length = 2)
    private String stockRoom;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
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