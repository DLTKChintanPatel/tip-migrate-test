// LINT_TAG 2C69BD16D6602A4A7F4B4EDF0A239B045E7CD7CB80065FD636892D59AF93AC3E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author mob
 */
@Entity
@Table(name = "RI_PO_LINE_SHIPMENT")
public class RiPoLineShipment extends DomainBase {
    @EmbeddedId
    private RiPoLineShipmentId riPoLineShipmentId;
    @Transient
    private String businessUnit;
    @Transient
    private String poNumber;
    @Transient
    private long releaseNum;
    @Transient
    private long poLine;
    @Transient
    private long shipmentNum;
    @Column(name = "SHIPMENT_QTY")
    private BigDecimal shipmentQty;
    @Column(name = "SCHEDULE_DATE", length = 7)
    private Date scheduleDate;
    @Column(name = "DATE_MRP_NEEDED", length = 7)
    private Date dateMrpNeeded;
    @Column(name = "DATE_ORG_PROMISED", length = 7)
    private Date dateOrgPromised;

    public RiPoLineShipment() {
        this.riPoLineShipmentId = new RiPoLineShipmentId();
    }

    public RiPoLineShipmentId getRiPoLineShipmentId() {
        return riPoLineShipmentId;
    }

    public void setRiPoLineShipmentId(RiPoLineShipmentId riPoLineShipmentId) {
        this.riPoLineShipmentId = riPoLineShipmentId;
        this.setBusinessUnit(riPoLineShipmentId.getBusinessUnit());
        this.setPoLine(riPoLineShipmentId.getPoLine());
        this.setPoNumber(riPoLineShipmentId.getPoNumber());
        this.setReleaseNum(riPoLineShipmentId.getReleaseNum());
        this.setShipmentNum(riPoLineShipmentId.getShipmentNum());
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.riPoLineShipmentId.setBusinessUnit(businessUnit);
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
        this.riPoLineShipmentId.setPoNumber(poNumber);
    }

    public long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(long releaseNum) {
        this.releaseNum = releaseNum;
        this.riPoLineShipmentId.setReleaseNum(releaseNum);
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
        this.riPoLineShipmentId.setPoLine(poLine);
    }

    public long getShipmentNum() {
        return shipmentNum;
    }

    public void setShipmentNum(long shipmentNum) {
        this.shipmentNum = shipmentNum;
        this.riPoLineShipmentId.setShipmentNum(shipmentNum);
    }

    public BigDecimal getShipmentQty() {
        return shipmentQty;
    }

    public void setShipmentQty(BigDecimal shipmentQty) {
        this.shipmentQty = shipmentQty;
    }

    public Date getScheduleDate() {
        return scheduleDate;
    }

    public void setScheduleDate(Date scheduleDate) {
        this.scheduleDate = scheduleDate;
    }

    public Date getDateMrpNeeded() {
        return dateMrpNeeded;
    }

    public void setDateMrpNeeded(Date dateMrpNeeded) {
        this.dateMrpNeeded = dateMrpNeeded;
    }

    public Date getDateOrgPromised() {
        return dateOrgPromised;
    }

    public void setDateOrgPromised(Date dateOrgPromised) {
        this.dateOrgPromised = dateOrgPromised;
    }
    
    
}