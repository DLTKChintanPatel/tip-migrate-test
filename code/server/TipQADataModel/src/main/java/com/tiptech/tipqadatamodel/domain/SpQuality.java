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

//Supplier Performance: Quality
public class SpQuality {
    
    final static Logger logger = LogManager.getLogger(SpQuality.class);
    
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private BigDecimal result;

    public SpQuality() {

    }

    public SpQuality(BigDecimal qtyAccepted, BigDecimal qtyRejected) {
        this.qtyAccepted = qtyAccepted;
        this.qtyRejected = qtyRejected;
    }
    
    
    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyRejected() {
        return qtyRejected;
    }

    public void setQtyRejected(BigDecimal qtyRejected) {
        this.qtyRejected = qtyRejected;
    }

    public BigDecimal getResult() {
        return result;
    }

    public void setResult(BigDecimal result) {
        this.result = result;
    }

    public static BigDecimal calculate(BigDecimal qtyAccepted, BigDecimal qtyRejected) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            BigDecimal tmpQty = qtyAccepted.add(qtyRejected);
            if ((qtyAccepted.compareTo(BigDecimal.ZERO) > 0) && (tmpQty.compareTo(BigDecimal.ZERO) > 0) ) {
                //result = ((qtyAccepted / (qtyAccepted + qtyRejected)) * 100);
                result = (qtyAccepted.divide(tmpQty)).multiply(BigDecimal.valueOf(100L));
            }
        }
        catch (ArithmeticException e) {
            //
        }
        return result;
    }
    
}
