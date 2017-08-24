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

//Supplier Performance: RIRate
public class SpRIRate {
    
    final static Logger logger = LogManager.getLogger(SpRIRate.class);
    
    private BigDecimal weightPieces = BigDecimal.ZERO;
    private BigDecimal weightLots = BigDecimal.ZERO;;
    private BigDecimal result = BigDecimal.ZERO;;
    private EnumTypes.ACTIVITY_TYPE activity = EnumTypes.ACTIVITY_TYPE.NONE; 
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

    public EnumTypes.ACTIVITY_TYPE getActivity() {
        return activity;
    }

    public void setActivity(EnumTypes.ACTIVITY_TYPE activity) {
        this.activity = activity;
    }

    public Boolean getDefaultCalc() {
        return defaultCalc;
    }

    public void setDefaultCalc(Boolean defaultCalc) {
        this.defaultCalc = defaultCalc;
    }

    public static BigDecimal calculate(BigDecimal percentPieces, BigDecimal percentLots, BigDecimal weightPieces, BigDecimal weightLots) {
        BigDecimal res = BigDecimal.ZERO;
        try {
            //result = (((percentPieces * weightPieces) + (percentLots * weightLots)) / 100);
            res = ((percentPieces.multiply(weightPieces)).add(percentLots.multiply(weightLots))).divide(BigDecimal.valueOf(100L));
        }
        catch (ArithmeticException e) {
            //
        }
        return res;
    }
    
    public BigDecimal calculate(BigDecimal percentPieces, BigDecimal percentLots) {
        result = this.calculate(percentPieces, percentLots, this.getWeightPieces(), this.getWeightLots());
        return result;
    }
    
}
