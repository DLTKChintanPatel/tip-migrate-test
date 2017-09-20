/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mob
 */

//Supplier Performance: RIRate
public class SpRIRate {
    
    final static Logger logger = LogManager.getLogger(SpRIRate.class);
    
    private BigDecimal weightPieces = BigDecimal.ZERO;
    private BigDecimal weightLots = BigDecimal.ZERO;;
    private BigDecimal result = BigDecimal.ZERO;;
    private EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE activity = EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE; 
    private Boolean defaultCalc;

    public SpRIRate() {

    }

    public SpRIRate(BigDecimal weightPieces, BigDecimal weightLots, Boolean defaultCalc) {
        this.weightPieces = weightPieces;
        this.weightLots = weightLots;
        this.defaultCalc = defaultCalc;
    }
    
    public BigDecimal getWeightPieces() {
        return weightPieces;
    }

    public void setWeightPieces(BigDecimal weightPieces) {
        this.weightPieces = weightPieces;
    }

    public BigDecimal getWeightLots() {
        return weightLots;
    }

    public void setWeightLots(BigDecimal weightLots) {
        this.weightLots = weightLots;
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

    public Boolean getDefaultCalc() {
        return defaultCalc;
    }

    public void setDefaultCalc(Boolean defaultCalc) {
        this.defaultCalc = defaultCalc;
    }

    /* formula: result = (((percentPieces * weightPieces) + (percentLots * weightLots)) / 100); */
    public static BigDecimal calculate(BigDecimal percentPieces, BigDecimal percentLots, BigDecimal weightPieces, BigDecimal weightLots) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if (!isNull(percentPieces) && !isNull(weightPieces)) {
                result = percentPieces.multiply(weightPieces);
            }
            if (!isNull(percentLots) && !isNull(weightLots)) {
                result = result.add(percentLots.multiply(weightLots));
            }
            if (result.compareTo(BigDecimal.ZERO) > 0) {
                result = result.divide(BigDecimal.valueOf(100L), 2, BigDecimal.ROUND_HALF_UP);
            }
            
            //result = ((percentPieces.multiply(weightPieces)).add(percentLots.multiply(weightLots))).divide(BigDecimal.valueOf(100L), 2, BigDecimal.ROUND_HALF_UP);
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance RI Rate Calculation");
        }
        return result;
    }
    
    public BigDecimal calculate(BigDecimal percentPieces, BigDecimal percentLots) {
        return this.result = SpRIRate.calculate(percentPieces, percentLots, this.getWeightPieces(), this.getWeightLots());
    }
    
}
