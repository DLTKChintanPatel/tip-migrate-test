package com.tiptech.tipqaservices.domain;

import java.math.BigDecimal;

public class IpInspectionQuantityDelta {
    
    private BigDecimal qtyAcceptedChange;
    private BigDecimal qtyMrbChange;
    private BigDecimal qtyRejectedChange;
    private BigDecimal totalInspectedQty;

    public IpInspectionQuantityDelta() {
        this.qtyAcceptedChange = BigDecimal.ZERO;
        this.qtyMrbChange = BigDecimal.ZERO;
        this.qtyRejectedChange = BigDecimal.ZERO;
        this.totalInspectedQty = BigDecimal.ZERO;
    }

    public BigDecimal getQtyAcceptedChange() {
        return qtyAcceptedChange;
    }

    public void setQtyAcceptedChange(BigDecimal qtyAcceptedChange) {
        this.qtyAcceptedChange = qtyAcceptedChange;
    }

    public BigDecimal getQtyMrbChange() {
        return qtyMrbChange;
    }

    public void setQtyMrbChange(BigDecimal qtyMrbChange) {
        this.qtyMrbChange = qtyMrbChange;
    }

    public BigDecimal getQtyRejectedChange() {
        return qtyRejectedChange;
    }

    public void setQtyRejectedChange(BigDecimal qtyRejectedChange) {
        this.qtyRejectedChange = qtyRejectedChange;
    }  

    public BigDecimal getTotalInspectedQty() {
        return totalInspectedQty;
    }

    public void setTotalInspectedQty(BigDecimal totalInspectedQty) {
        this.totalInspectedQty = totalInspectedQty;
    }

    @Override
    public String toString() {
        return "IpInspectionQuantityDelta{" + "qtyAcceptedChange=" + qtyAcceptedChange + ", qtyMrbChange=" + qtyMrbChange + ", qtyRejectedChange=" + qtyRejectedChange + ", totalInspectedQty=" + totalInspectedQty + '}';
    }

    
    
    
}
