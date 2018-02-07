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
public class SpBlendRate {
    
    final static Logger logger = LogManager.getLogger(SpBlendRate.class);
    
    private String message;
    private SpRIDelivery riDelivery;
    private SpRIQuality riQuality;
    private SpPoDelivery poDelivery;
    
    /** @TODO need to create a class */
    //private SpDpmoRate dpmoRate;
    
    private SpNcRate ncRate;
    private SpCaRate caRate;
    private SpQualitative qualitativeRate;

    public SpBlendRate() {
        this.riDelivery = new SpRIDelivery(); 
        this.riQuality = new SpRIQuality(); 
        this.poDelivery = new SpPoDelivery(); 
        this.ncRate = new SpNcRate(); 
        this.caRate = new SpCaRate(); 
        this.qualitativeRate = new SpQualitative(); 
    }
    
//    public SpBlendRate(SpBlendRate in) {
//        super();
//        this.message = in.message;
//        this.riDelivery = new SpRIDelivery(in.getRiDelivery());
//    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public SpRIDelivery getRiDelivery() {
        return riDelivery;
    }

    public void setRiDelivery(SpRIDelivery riDelivery) {
        this.riDelivery = riDelivery;
    }

    public SpRIQuality getRiQuality() {
        return riQuality;
    }

    public void setRiQuality(SpRIQuality riQuality) {
        this.riQuality = riQuality;
    }

    public SpPoDelivery getPoDelivery() {
        return poDelivery;
    }

    public void setPoDelivery(SpPoDelivery poDelivery) {
        this.poDelivery = poDelivery;
    }

    public SpNcRate getNcRate() {
        return ncRate;
    }

    public void setNcRate(SpNcRate ncRate) {
        this.ncRate = ncRate;
    }

    public SpCaRate getCaRate() {
        return caRate;
    }

    public void setCaRate(SpCaRate caRate) {
        this.caRate = caRate;
    }

    public SpQualitative getQualitativeRate() {
        return qualitativeRate;
    }

    public void setQualitativeRate(SpQualitative qualitativeRate) {
        this.qualitativeRate = qualitativeRate;
    }
    
    public static BigDecimal calculate(BigDecimal rate, BigDecimal weight) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if (!isNull(rate) && !isNull(weight)) {
                result = rate.multiply(weight);
            }
            if (result.compareTo(BigDecimal.ZERO) > 0) {
                result = result.divide(BigDecimal.valueOf(100L), 2, BigDecimal.ROUND_HALF_UP);
            }
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance Blend Rate Calculation");
        }
        return result;
    }
    
}
