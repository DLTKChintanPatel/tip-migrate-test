// LINT_TAG 4D0BAC98287B5E790AC77E19A9B129987A71DF1D212904E71207180ECDD1D0DE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mob
 */
public class SupplierPODelivery implements Cloneable {
    
    final static Logger logger = LogManager.getLogger(SupplierPODelivery.class);
    
    private String supplier;
    private String businessUnit;
    private String poNumber;
    private Long releaseNum;
    private Long poLine;
    private long shipmentNum;
    private String siteCode;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateMrpPromised;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date scheduleDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOrgPromised;
    private BigDecimal qtyOrdered;
    private BigDecimal qtyReceived;
    private BigDecimal daysEarly;
    private BigDecimal daysLate;
    private BigDecimal qtyEarly;
    private BigDecimal qtyLate;
    private BigDecimal qtyOutstanding;
    private BigDecimal partialCredit;

    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }

    public long getShipmentNum() {
        return shipmentNum;
    }

    public void setShipmentNum(long shipmentNum) {
        this.shipmentNum = shipmentNum;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }
    
    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Date getDateMrpPromised() {
        return dateMrpPromised;
    }

    public void setDateMrpPromised(Date dateMrpPromised) {
        this.dateMrpPromised = dateMrpPromised;
    }

    public Date getScheduleDate() {
        return scheduleDate;
    }

    public void setScheduleDate(Date scheduleDate) {
        this.scheduleDate = scheduleDate;
    }

    public Date getDateOrgPromised() {
        return dateOrgPromised;
    }

    public void setDateOrgPromised(Date dateOrgPromised) {
        this.dateOrgPromised = dateOrgPromised;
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

    public BigDecimal getDaysEarly() {
        return daysEarly;
    }

    public void setDaysEarly(BigDecimal daysEarly) {
        this.daysEarly = daysEarly;
    }

    public BigDecimal getDaysLate() {
        return daysLate;
    }

    public void setDaysLate(BigDecimal daysLate) {
        this.daysLate = daysLate;
    }

    public BigDecimal getQtyEarly() {
        return qtyEarly;
    }

    public void setQtyEarly(BigDecimal qtyEarly) {
        this.qtyEarly = qtyEarly;
    }

    public BigDecimal getQtyLate() {
        return qtyLate;
    }

    public void setQtyLate(BigDecimal qtyLate) {
        this.qtyLate = qtyLate;
    }

    public BigDecimal getQtyOutstanding() {
        return qtyOutstanding;
    }

    public static BigDecimal calculateOutstanding(BigDecimal qtyOrdered, BigDecimal qtyReceived) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if (!isNull(qtyOrdered)) {
                if (isNull(qtyReceived)) {
                  result = qtyOrdered;
                } else if (qtyOrdered.compareTo(qtyReceived) >= 0) {
                    result = qtyOrdered.subtract(qtyReceived);
                }
            }    
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance PO Delivery Outstanding Calculation");
        }
        return result;
    }

    public void calculateOutstanding() {
        this.qtyOutstanding = SupplierPODelivery.calculateOutstanding(this.qtyOrdered, this.qtyReceived);
    }

    public BigDecimal getPartialCredit() {
        return partialCredit;
    }

    /* formula: result = (((qtyReceived - (qtyEarly + aQtyLate)) / qtyOrdered) * 100) */
    public static BigDecimal calculatePartialCredit(BigDecimal qtyOrdered, BigDecimal qtyReceived, BigDecimal qtyEarly, BigDecimal qtyLate) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if (!isNull(qtyReceived)) {
                BigDecimal onTimeQty = qtyReceived;
                if (!isNull(qtyEarly)) {
                    onTimeQty = onTimeQty.subtract(qtyEarly);
                }
                if (!isNull(qtyLate)) {
                    onTimeQty = onTimeQty.subtract(qtyLate);
                }
                if ((qtyOrdered.compareTo(BigDecimal.ZERO) > 0) && (onTimeQty.compareTo(BigDecimal.ZERO) > 0) ) {
                    result = (onTimeQty.divide(qtyOrdered, 4, BigDecimal.ROUND_HALF_UP)).multiply(BigDecimal.valueOf(100L));
                }
            }    
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance PO Delivery Partial Credit Calculation");
        }
        return result;
    }

    public void calculatePartialCredit() {
        this.partialCredit = SupplierPODelivery.calculatePartialCredit(this.qtyOrdered, this.qtyReceived, this.qtyEarly, this.qtyLate);
    }

    @Override
    public SupplierPODelivery clone() throws CloneNotSupportedException {
        SupplierPODelivery clonedObj = (SupplierPODelivery) super.clone();
        clonedObj.setSiteCode(String.valueOf(this.getSiteCode()));
        return clonedObj;
    }

    @Override
    public String toString() {
        return "SupplierPODelivery{" + "supplier=" + supplier + ", businessUnit=" + businessUnit + ", poNumber=" + poNumber + ", releaseNum=" + releaseNum + ", poLine=" + poLine + ", shipmentNum=" + shipmentNum + ", siteCode=" + siteCode + ", dateMrpPromised=" + dateMrpPromised + ", scheduleDate=" + scheduleDate + ", dateOrgPromised=" + dateOrgPromised + ", qtyOrdered=" + qtyOrdered + ", qtyReceived=" + qtyReceived + ", daysEarly=" + daysEarly + ", daysLate=" + daysLate + ", qtyEarly=" + qtyEarly + ", qtyLate=" + qtyLate + ", qtyOutstanding=" + qtyOutstanding + ", partialCredit=" + partialCredit + '}';
    }
    
}
