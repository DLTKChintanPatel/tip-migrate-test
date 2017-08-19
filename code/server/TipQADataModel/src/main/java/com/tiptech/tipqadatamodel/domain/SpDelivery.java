/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mob
 */

//Supplier Performance: Delivery
public class SpDelivery {
    
    final static Logger logger = LogManager.getLogger(SpDelivery.class);

    private BigDecimal qtyTotal = BigDecimal.ZERO;
    private BigDecimal qtyEarly = BigDecimal.ZERO;
    private BigDecimal qtyLate = BigDecimal.ZERO;
    private BigDecimal resultEarly = BigDecimal.ZERO;
    private BigDecimal resultLate = BigDecimal.ZERO;
    private BigDecimal resultOnTime = BigDecimal.ZERO;

//    public SpDelivery() {
//
//    }
//
//    public SpDelivery(BigDecimal qtyTotal, BigDecimal qtyEarly, BigDecimal qtyLate) {
//        this.qtyTotal = qtyTotal;
//        this.qtyEarly = qtyEarly;
//        this.qtyLate = qtyLate;
//    }

    
    public BigDecimal getQtyTotal() {
        return qtyTotal;
    }

    public void setQtyTotal(BigDecimal qtyTotal) {
        this.qtyTotal = qtyTotal;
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

    public BigDecimal getResultEarly() {
        return resultEarly;
    }

    public void setResultEarly(BigDecimal resultEarly) {
        this.resultEarly = resultEarly;
    }

    public BigDecimal getResultLate() {
        return resultLate;
    }

    public void setResultLate(BigDecimal resultLate) {
        this.resultLate = resultLate;
    }

    public BigDecimal getResultOnTime() {
        return resultOnTime;
    }

    public void setResultOnTime(BigDecimal resultOnTime) {
        this.resultOnTime = resultOnTime;
    }

    public static BigDecimal calculateEarlyOrLate(BigDecimal qtyTotal, BigDecimal qtyEarlyOrLate) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if ((qtyTotal.compareTo(BigDecimal.ZERO) > 0) && (qtyEarlyOrLate.compareTo(BigDecimal.ZERO) > 0) ) {
                //result = ((qtyEarlyOrLate /qtyTotal) * 100);
                result = (qtyEarlyOrLate.divide(qtyTotal)).multiply(BigDecimal.valueOf(100L));
            }
        }
        catch (ArithmeticException e) {
            //
        }
        return result;
    }

    public static BigDecimal calculateEarly(BigDecimal qtyTotal, BigDecimal qtyEarly) {
        return calculateEarlyOrLate(qtyTotal, qtyEarly);
    }

    public void calculateEarly() {
        this.resultEarly = this.calculateEarlyOrLate(this.qtyTotal, this.qtyEarly);
    }

    public static BigDecimal calculateLate(BigDecimal qtyTotal, BigDecimal qtyLate) {
        return calculateEarlyOrLate(qtyTotal, qtyLate);
    }

    public void calculateLate() {
        this.resultLate = this.calculateEarlyOrLate(this.qtyTotal, this.qtyLate);
    }

    public static BigDecimal calculateOnTime(BigDecimal qtyTotal, BigDecimal qtyEarly, BigDecimal qtyLate) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            BigDecimal tmpQty = qtyTotal.subtract(qtyEarly.add(qtyLate));
            if ((qtyTotal.compareTo(BigDecimal.ZERO) > 0) && (tmpQty.compareTo(BigDecimal.ZERO) > 0) ) {
                //result = (((qtyTotal - (qtyEarly + aQtyLate)) / qtyLate) * 100);
                result = (tmpQty.divide(qtyTotal)).multiply(BigDecimal.valueOf(100L));
            }
        }
        catch (ArithmeticException e) {
            //
        }
        return result;
    }

    public void calculateOnTime() {
        this.resultOnTime = this.calculateOnTime(this.qtyTotal, this.qtyEarly, this.qtyLate);
    }

}
