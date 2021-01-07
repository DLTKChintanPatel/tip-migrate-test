// LINT_TAG 172BA4D827EFF32CDB3033488987A9B5D28F2282382A0B74F29ACC8DC8A726EB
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
//Supplier Performance: PO Delivery
public class SpxDelivery extends SpDelivery implements Cloneable{
    
    final static Logger logger = LogManager.getLogger(SpxDelivery.class);
    
    private BigDecimal qtyOrdered = BigDecimal.ZERO;
    private BigDecimal qtyOutstanding = BigDecimal.ZERO;
    private BigDecimal resultOutstanding = BigDecimal.ZERO;

    public BigDecimal getQtyOrdered() {
        return qtyOrdered;
    }

    public void setQtyOrdered(BigDecimal qtyOrdered) {
        this.qtyOrdered = qtyOrdered;
    }

    public BigDecimal getQtyOutstanding() {
        return qtyOutstanding;
    }

    public void setQtyOutstanding(BigDecimal qtyOutstanding) {
        this.qtyOutstanding = qtyOutstanding;
    }

    public BigDecimal getResultOutstanding() {
        return resultOutstanding;
    }

    public void setResultOutstanding(BigDecimal resultOutstanding) {
        this.resultOutstanding = resultOutstanding;
    }

    public static BigDecimal calculateOutstanding(BigDecimal qtyOrdered, BigDecimal qtyTotal) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if (!isNull(qtyOrdered)) {
                result = qtyOrdered;
                if (!isNull(qtyTotal)) {
                    result = result.subtract(qtyTotal);
                }
            }    
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance PO Delivery Outstanding Calculation");
        }
        return result;
    }

    @Override
    public void calculateLate() {
        this.resultLate = SpDelivery.calculateEarlyOrLate(this.qtyOrdered, this.qtyLate);
    }

    public void calculateOutstanding() {
        this.qtyOutstanding = SpxDelivery.calculateOutstanding(this.qtyOrdered, super.getQtyTotal());
    }

    public static BigDecimal calculateResultOutstanding(BigDecimal qtyOrdered, BigDecimal qtyTotal) {
        BigDecimal resultInPercent = BigDecimal.ZERO;
        BigDecimal result = SpxDelivery.calculateOutstanding(qtyOrdered, qtyTotal);
        try {
            if ((result.compareTo(BigDecimal.ZERO) > 0) && (qtyOrdered.compareTo(BigDecimal.ZERO) > 0) ) {
                resultInPercent = (result.divide(qtyOrdered, 4, BigDecimal.ROUND_HALF_UP)).multiply(BigDecimal.valueOf(100L));
            }
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance PO Delivery Result Outstanding Calculation");
        }
        return resultInPercent;
    }

    public void calculateResultOutstanding() {
        this.resultOutstanding = SpxDelivery.calculateResultOutstanding(this.qtyOrdered, super.getQtyTotal());
    }
    
    @Override
    public SpxDelivery clone() throws CloneNotSupportedException {
        SpxDelivery clonedObj = (SpxDelivery) super.clone();
        return clonedObj;
    }

}
