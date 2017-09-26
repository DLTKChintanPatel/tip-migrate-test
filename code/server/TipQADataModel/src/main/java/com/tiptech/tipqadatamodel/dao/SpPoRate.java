/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import static java.util.Objects.isNull;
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
    
    /* formula: result = (percentPieces * weightPieces) / 100) */
    public static BigDecimal calculate(BigDecimal percentPieces, BigDecimal weightPieces) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if (!isNull(percentPieces) && !isNull(weightPieces)) {
                result = percentPieces.multiply(weightPieces);
            }
            if (result.compareTo(BigDecimal.ZERO) > 0) {
                result = result.divide(BigDecimal.valueOf(100L), 2, BigDecimal.ROUND_HALF_UP);
            }
            
            //result = (percentPieces.multiply(weightPieces)).divide(BigDecimal.valueOf(100L), 2, BigDecimal.ROUND_HALF_UP);
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance RI Rate Calculation");
        }
        return result;
    }
    
    public BigDecimal calculate(BigDecimal percentPieces) {
        return this.result = SpPoRate.calculate(percentPieces, this.getWeightPieces());
    }
    
    
}
