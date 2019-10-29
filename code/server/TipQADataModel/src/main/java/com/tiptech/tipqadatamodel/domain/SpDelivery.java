// LINT_TAG DFD6B3FED242E6B9F43C4BE2A026D044572EC3AB2A88F4C19BB41964E82F4556
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mob
 */

//Supplier Performance: Delivery
public class SpDelivery implements Cloneable {
    
    final static Logger logger = LogManager.getLogger(SpDelivery.class);

    private BigDecimal qtyTotal = BigDecimal.ZERO;
    private BigDecimal qtyEarly = BigDecimal.ZERO;
    private BigDecimal qtyLate = BigDecimal.ZERO;
    private BigDecimal resultEarly = BigDecimal.ZERO;
    private BigDecimal resultLate = BigDecimal.ZERO;
    private BigDecimal resultOnTime = BigDecimal.ZERO;

    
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

    /* formula: result = ((qtyEarlyOrLate /qtyTotal) * 100) */
    public static BigDecimal calculateEarlyOrLate(BigDecimal qtyTotal, BigDecimal qtyEarlyOrLate) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if (!isNull(qtyTotal) && !isNull(qtyEarlyOrLate)) {
                if ((qtyTotal.compareTo(BigDecimal.ZERO) > 0) && (qtyEarlyOrLate.compareTo(BigDecimal.ZERO) > 0) ) {//NOPMD
                    // we need to calc % to 2 decimal
                    result = (qtyEarlyOrLate.divide(qtyTotal, 4, BigDecimal.ROUND_HALF_UP)).multiply(BigDecimal.valueOf(100L));
                }
            }    
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance RI Delivery Early or Late Quantity %age Calculation");
        }
        return result;
    }

    public static BigDecimal calculateEarly(BigDecimal qtyTotal, BigDecimal qtyEarly) {
        return calculateEarlyOrLate(qtyTotal, qtyEarly);
    }

    public void calculateEarly() {
        this.resultEarly = SpDelivery.calculateEarlyOrLate(this.qtyTotal, this.qtyEarly);
    }

    public static BigDecimal calculateLate(BigDecimal qtyTotal, BigDecimal qtyLate) {
        return calculateEarlyOrLate(qtyTotal, qtyLate);
    }

    public void calculateLate() {
        this.resultLate = SpDelivery.calculateEarlyOrLate(this.qtyTotal, this.qtyLate);
    }

    /* formula: result = (((qtyTotal - (qtyEarly + aQtyLate)) / qtyTotal) * 100) */
    public static BigDecimal calculateOnTime(BigDecimal qtyTotal, BigDecimal qtyEarly, BigDecimal qtyLate) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if (!isNull(qtyTotal)) {
                BigDecimal tmpQty = qtyTotal;
                if (!isNull(qtyEarly)) {
                    tmpQty = tmpQty.subtract(qtyEarly);
                }
                if (!isNull(qtyLate)) {
                    tmpQty = tmpQty.subtract(qtyLate);
                }
                //BigDecimal tmpQty = qtyTotal.subtract(qtyEarly.add(qtyLate));
                if ((qtyTotal.compareTo(BigDecimal.ZERO) > 0) && (tmpQty.compareTo(BigDecimal.ZERO) > 0) ) {
                    // we need to calc % to 2 decimal
                    result = (tmpQty.divide(qtyTotal, 4, BigDecimal.ROUND_HALF_UP)).multiply(BigDecimal.valueOf(100L));
                }
            }    
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance RI Delivery OnTime Calculation");
        }
        return result;
    }

    public void calculateOnTime() {
        this.resultOnTime = SpDelivery.calculateOnTime(this.qtyTotal, this.qtyEarly, this.qtyLate);
    }

    public void calculateOnTime(BigDecimal qtyOrdered) {
        this.resultOnTime = SpDelivery.calculateOnTime(qtyOrdered, this.qtyEarly, this.qtyLate);
    }

    public SpDelivery clone() throws CloneNotSupportedException {
        SpDelivery clonedObj = (SpDelivery) super.clone();
        return clonedObj; 
    }

    
}
