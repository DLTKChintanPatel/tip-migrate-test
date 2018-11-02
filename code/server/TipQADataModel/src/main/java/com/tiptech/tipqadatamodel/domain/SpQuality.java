// LINT_TAG 74B92800C7AA8059E548314B724BDE369928A1DA1EACEEBFCB31A4626848BC44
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

//Supplier Performance: Quality
public class SpQuality implements Cloneable{
    
    final static Logger logger = LogManager.getLogger(SpQuality.class);
    
    private BigDecimal qtyAccepted = BigDecimal.ZERO;
    private BigDecimal qtyRejected = BigDecimal.ZERO;
    private BigDecimal result = BigDecimal.ZERO;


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

    /* formula: result = ((qtyAccepted / (qtyAccepted + qtyRejected)) * 100); */
    public static BigDecimal calculate(BigDecimal qtyAccepted, BigDecimal qtyRejected) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if (!isNull(qtyAccepted)) {
                BigDecimal tmpQty = qtyAccepted;
                if (!isNull(qtyRejected)) {
                    tmpQty = tmpQty.add(qtyRejected);
                }
                if ((qtyAccepted.compareTo(BigDecimal.ZERO) > 0) && (tmpQty.compareTo(BigDecimal.ZERO) > 0) ) {
                    // we need to calc % to 2 decimal
                    result = (qtyAccepted.divide(tmpQty, 4, BigDecimal.ROUND_HALF_UP)).multiply(BigDecimal.valueOf(100L));
                }
            }
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance Quality Calculation");
        }
        return result;
    }
    
    public void calculate() {
        this.result = SpQuality.calculate(this.qtyAccepted, this.qtyRejected);
    }
    
    @Override
    public SpQuality clone() throws CloneNotSupportedException {
        SpQuality clonedObj = (SpQuality) super.clone();
        return clonedObj;
    }

}
