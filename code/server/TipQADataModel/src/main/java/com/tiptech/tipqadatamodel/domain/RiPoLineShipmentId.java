package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class RiPoLineShipmentId implements Serializable {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "PO_LINE", nullable = false)
    private long poLine;
    @Column(name = "PO_NUMBER", nullable = false, length = 20)
    private String poNumber;
    @Column(name = "RELEASE_NUM", nullable = false)
    private long releaseNum;
    @Column(name = "SHIPMENT_NUM", nullable = false)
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