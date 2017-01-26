package com.tiptech.tipqaservices.domain;

import java.math.BigDecimal;

public class IpInspectionQuantityDelta {
    
    private BigDecimal qtyAcceptedChange;
    private BigDecimal qtyMrbChange;
    private BigDecimal qtyRejectedChange;  

    public IpInspectionQuantityDelta() {
        this.qtyAcceptedChange = BigDecimal.ZERO;
        this.qtyMrbChange = BigDecimal.ZERO;
        this.qtyRejectedChange = BigDecimal.ZERO;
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
}
