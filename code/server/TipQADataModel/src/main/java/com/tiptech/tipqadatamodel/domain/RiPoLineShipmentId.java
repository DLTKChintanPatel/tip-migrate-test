package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class RiPoLineShipmentId implements Serializable {
    private String businessUnit;
    private long poLine;
    private String poNumber;
    private long releaseNum;
    private long shipmentNum;

    public RiPoLineShipmentId() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public long getShipmentNum() {
        return shipmentNum;
    }

    public void setShipmentNum(long shipmentNum) {
        this.shipmentNum = shipmentNum;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof RiPoLineShipmentId that)) return false;
        return getPoLine() == that.getPoLine() && getReleaseNum() == that.getReleaseNum() && getShipmentNum() == that.getShipmentNum() && Objects.equals(getBusinessUnit(), that.getBusinessUnit()) && Objects.equals(getPoNumber(), that.getPoNumber());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getPoLine(), getPoNumber(), getReleaseNum(), getShipmentNum());
    }
}
