package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

public class PoDeliveryId implements Serializable {
    private static final long serialVersionUID = 1L;

    private String businessUnit;
    private String poNumber;
    private long releaseNum;
    private long poLine;
    private long shipmentNum;
    private String siteCode;

    public PoDeliveryId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof PoDeliveryId)) return false;
        PoDeliveryId other = (PoDeliveryId) o;
        return java.util.Objects.equals(businessUnit, other.businessUnit) &&
                java.util.Objects.equals(poNumber, other.poNumber) &&
                releaseNum == other.releaseNum &&
                poLine == other.poLine &&
                shipmentNum == other.shipmentNum &&
                java.util.Objects.equals(siteCode, other.siteCode);
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(businessUnit, poNumber, releaseNum, poLine, shipmentNum, siteCode);
    }
}
