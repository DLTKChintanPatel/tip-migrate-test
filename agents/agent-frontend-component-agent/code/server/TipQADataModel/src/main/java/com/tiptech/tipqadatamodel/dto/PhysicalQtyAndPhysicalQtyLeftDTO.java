// LINT_TAG C942F8C77D1AC1FA954332EF72D2B0B2DD990830ED6C8834FC46FBB895700E30
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class PhysicalQtyAndPhysicalQtyLeftDTO extends BaseDTO{
    private BigDecimal physicalQty;
    private BigDecimal physicalQtyLeft;

    public PhysicalQtyAndPhysicalQtyLeftDTO(BigDecimal physicalQty, BigDecimal physicalQtyLeft) {
        this.physicalQty = physicalQty;
        this.physicalQtyLeft = physicalQtyLeft;
    }

    public BigDecimal getPhysicalQty() {
        return physicalQty;
    }

    public void setPhysicalQty(BigDecimal physicalQty) {
        this.physicalQty = physicalQty;
    }

    public BigDecimal getPhysicalQtyLeft() {
        return physicalQtyLeft;
    }

    public void setPhysicalQtyLeft(BigDecimal physicalQtyLeft) {
        this.physicalQtyLeft = physicalQtyLeft;
    }
}
