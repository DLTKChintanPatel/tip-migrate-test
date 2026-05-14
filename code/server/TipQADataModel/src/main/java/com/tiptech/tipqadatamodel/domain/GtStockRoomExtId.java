package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GtStockRoomExtId implements Serializable {
    @Column(name = "STOCK_ROOM", nullable = false, length = 2)
    private String stockRoom;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public GtStockRoomExtId() {
    }

    public GtStockRoomExtId(String stockRoom, String businessUnit) {
        this.stockRoom = stockRoom;
        this.businessUnit = businessUnit;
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GtStockRoomExtId that)) return false;
        return Objects.equals(getStockRoom(), that.getStockRoom()) && Objects.equals(getBusinessUnit(), that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getStockRoom(), getBusinessUnit());
    }
}