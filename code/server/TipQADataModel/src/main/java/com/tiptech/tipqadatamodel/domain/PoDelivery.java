// LINT_TAG A1CB90A1C801D5E1F48742467CC7603ED1E31F8E69BDCCBB5FF2F641782A27CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;


/**
 *
 * @author mob
 */
public class PoDelivery extends BaseDelivery {

    private String poNumber;
    private long releaseNum;
    private long poLine;
    private long shipmentNum;
    private BigDecimal qtyOrdered;
    private BigDecimal qtyReceived;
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

}
