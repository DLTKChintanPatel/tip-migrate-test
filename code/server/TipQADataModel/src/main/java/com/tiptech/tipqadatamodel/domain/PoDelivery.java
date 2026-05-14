// LINT_TAG A1CB90A1C801D5E1F48742467CC7603ED1E31F8E69BDCCBB5FF2F641782A27CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;


/**
 *
 * @author mob
 */
@IdClass(PoDeliveryId.class)
@Entity
@Table(name = "PO_DELIVERY")
public class PoDelivery extends BaseDelivery {

    // businessUnit and siteCode are composite key fields — shadow BaseDelivery's @Transient declarations
    @Id
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @Column(name = "SITE_CODE", nullable = false, length = 15)
    private String siteCode;

    @Id
    @Column(name = "PO_NUMBER", nullable = false, length = 20)
    private String poNumber;
    @Id
    @Column(name = "RELEASE_NUM", nullable = false)
    private long releaseNum;
    @Id
    @Column(name = "PO_LINE", nullable = false)
    private long poLine;
    @Id
    @Column(name = "SHIPMENT_NUM", nullable = false)
    private long shipmentNum;
    @Column(name = "QTY_ORDERED")
    private BigDecimal qtyOrdered;
    @Column(name = "QTY_RECEIVED")
    private BigDecimal qtyReceived;
    @Column(name = "PARTIAL_CREDIT")
    private BigDecimal partialCredit;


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

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public long getShipmentNum() {
        return shipmentNum;
    }

    public void setShipmentNum(long shipmentNum) {
        this.shipmentNum = shipmentNum;
    }

    public BigDecimal getQtyOrdered() {
        return qtyOrdered;
    }

    public void setQtyOrdered(BigDecimal qtyOrdered) {
        this.qtyOrdered = qtyOrdered;
    }

    public BigDecimal getQtyReceived() {
        return qtyReceived;
    }

    public void setQtyReceived(BigDecimal qtyReceived) {
        this.qtyReceived = qtyReceived;
    }

    public BigDecimal getPartialCredit() {
        return partialCredit;
    }

    public void setPartialCredit(BigDecimal partialCredit) {
        this.partialCredit = partialCredit;
    }

    // Override getters/setters for shadowed key fields to return PoDelivery's own fields
    @Override
    public String getBusinessUnit() { return businessUnit; }

    @Override
    public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }

    @Override
    public String getSiteCode() { return siteCode; }

    @Override
    public void setSiteCode(String siteCode) { this.siteCode = siteCode; }
}
