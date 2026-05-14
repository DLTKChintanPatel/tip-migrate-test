// LINT_TAG FD19FDE5082D8037802E0CE309BEF4A5F5D6E1C98F412318BC16598D2D1092E7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.MappedSuperclass;
import jakarta.persistence.Transient;
import java.math.BigDecimal;

/**
 *
 * @author mob
 */
@MappedSuperclass
public class BaseDelivery extends DomainBase {
    
     @Transient
     private String businessUnit;
     @Column(name = "DAYS_EARLY")
     private BigDecimal daysEarly;
     @Column(name = "DAYS_LATE")
     private BigDecimal daysLate;
     @Column(name = "QTY_EARLY")
     private BigDecimal qtyEarly;
     @Column(name = "QTY_LATE")
     private BigDecimal qtyLate;
     @Transient
     private String siteCode;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
     
     
}
