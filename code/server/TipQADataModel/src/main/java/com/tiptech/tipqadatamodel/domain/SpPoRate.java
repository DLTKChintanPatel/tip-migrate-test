// LINT_TAG E539526FC02C827EA8E8952610F8AE97B42323A54153AB7BBB61E7C4C3E5BA1C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mob
 */
//Supplier Performance: Po Delivery Rate
public class SpPoRate {
    
    final static Logger logger = LogManager.getLogger(SpPoRate.class);
    
    private BigDecimal weightPieces = BigDecimal.ZERO;
    private BigDecimal result = BigDecimal.ZERO;;
    private EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE activity = EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE;
    
    public SpPoRate() {

    }

    public SpPoRate(BigDecimal weightPieces) {
        this.weightPieces = weightPieces;
    }

    public BigDecimal getWeightPieces() {
        return weightPieces;
    }

    public void setWeightPieces(BigDecimal weightPieces) {
        this.weightPieces = weightPieces;
    }

    public BigDecimal getResult() {
        return result;
    }

    public void setResult(BigDecimal result) {
        this.result = result;
    }

    public EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE getActivity() {
        return activity;
    }

    public void setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE activity) {
        this.activity = activity;
    }
    
    /* formula: result=((qtyOrdered-qtyOnTime)/qtyOrdered)*100 */
    public static BigDecimal calculateResult(BigDecimal qtyOnTime, BigDecimal qtyOrdered) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            //if ((qtyOnTime.compareTo(BigDecimal.ZERO) > 0) && (qtyOrdered.compareTo(BigDecimal.ZERO) > 0)) {
            //    result = (qtyOnTime.divide(qtyOrdered, 4, BigDecimal.ROUND_HALF_UP)).multiply(BigDecimal.valueOf(100L));
            //}
            
            if (qtyOrdered.compareTo(BigDecimal.ZERO) > 0) {
                result = ((qtyOrdered.subtract(qtyOnTime)).divide(qtyOrdered, 4, BigDecimal.ROUND_HALF_UP)).multiply(BigDecimal.valueOf(100L));
            }
        }    
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance PO Rate Calculation");
        }
        return result;
    }
    
    public BigDecimal calculate(BigDecimal qtyOnTime, BigDecimal qtyOrdered) {
        return this.result = SpPoRate.calculateResult(qtyOnTime, qtyOrdered);
    }

    public BigDecimal calculate(BigDecimal qtyEarly, BigDecimal qtyLate, BigDecimal qtyOrdered) {
        return this.result = SpPoRate.calculateResult(qtyEarly.add(qtyLate), qtyOrdered);
    }

}
