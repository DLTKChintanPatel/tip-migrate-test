// LINT_TAG DEBB9455D7668CD10CB4931CB73A45899E055975307D0C1F51AE14F55225F253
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
//Supplier Performance: CaRate
public class SpCaRate implements Cloneable {

    final static Logger logger = LogManager.getLogger(SpCaRate.class);

    private int monthsFound = 0;
    private SpCaDemerit demerit;
    private BigDecimal result = new BigDecimal(100);    //start with 100, then subtract penalties 

    
    public SpCaRate() {
        this.demerit = new SpCaDemerit();
    }

    
    public int getMonthsFound() {
        return monthsFound;
    }

    public void setMonthsFound(int monthsFound) {
        this.monthsFound = monthsFound;
    }

    public SpCaDemerit getDemerit() {
        return demerit;
    }

    public void setDemerit(SpCaDemerit demerit) {
        this.demerit = demerit;
    }

    public BigDecimal getResult() {
        return result;
    }

    public void setResult(BigDecimal result) {
        this.result = result;
    }


    /* formula: result = ((monthsFound * 100) - penalty) / monthsFound) */
    public static BigDecimal calculate(BigDecimal penalty, int monthsFound) {
        
        BigDecimal res = BigDecimal.ZERO;
        try {
            if ((monthsFound > 0) && !isNull(penalty)) {
                res = ((new BigDecimal(monthsFound * 100)).subtract(penalty)).divide(new BigDecimal(monthsFound), BigDecimal.ROUND_HALF_UP);
            }    
        }
        catch (ArithmeticException e) {
            logger.error("Error on calculating Supplier Performance CA Calculation");
        }
        return res;
    }

    public void calculate() {
        this.result = SpCaRate.calculate(this.demerit.getResult(), this.monthsFound);
    }
    
    @Override
    public SpCaRate clone() throws CloneNotSupportedException {
        SpCaRate clonedObj = (SpCaRate) super.clone();
        clonedObj.demerit = this.demerit.clone();
        return clonedObj; 
    }
}
