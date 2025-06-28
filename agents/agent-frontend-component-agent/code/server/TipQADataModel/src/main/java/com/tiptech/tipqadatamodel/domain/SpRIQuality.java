// LINT_TAG DE6E1DBFF96771FB3AEEE8CDA72E3C38E4579388B2B1AAA3C40B53539C5B0437
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.math.BigDecimal;

import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */

//Supplier Performance: RIQuality
public class SpRIQuality extends SpRIRate implements Cloneable{
    
    final static Logger logger = LogManager.getLogger(SpRIQuality.class);
    
    private SpQuality qualityPieces;
    private SpQuality qualityLots;
    private BigDecimal totalDefects = BigDecimal.ZERO;
    private BigDecimal totalQty = BigDecimal.ZERO;
    private BigDecimal totalOpportunityCount = BigDecimal.ZERO;
//    private BigDecimal dpmo = BigDecimal.ZERO;
    private BigDecimal dpmo = null;

    public SpRIQuality() {
        this.qualityPieces = new SpQuality();
        this.qualityLots = new SpQuality();
    }

    public SpRIQuality(SpQuality qualityPieces, SpQuality qualityLots) {
        this.qualityPieces = qualityPieces;
        this.qualityLots = qualityLots;
    }

    public SpQuality getQualityPieces() {
        return qualityPieces;
    }

    public void setQualityPieces(SpQuality qualityPieces) {
        this.qualityPieces = qualityPieces;
    }

    public SpQuality getQualityLots() {
        return qualityLots;
    }

    public void setQualityLots(SpQuality qualityLots) {
        this.qualityLots = qualityLots;
    }

    public BigDecimal getTotalDefects() {
        return totalDefects;
    }

    public void setTotalDefects(BigDecimal totalDefects) {
        this.totalDefects = totalDefects;
    }

    public BigDecimal getTotalQty() {
        return totalQty;
    }

    public void setTotalQty(BigDecimal totalQty) {
        this.totalQty = totalQty;
    }

    public BigDecimal getTotalOpportunityCount() {
        return totalOpportunityCount;
    }

    public void setTotalOpportunityCount(BigDecimal totalOpportunityCount) {
        this.totalOpportunityCount = totalOpportunityCount;
    }

    public BigDecimal getDefectPercent() {
        return calculateDefectPercent();
    }
    
    public BigDecimal getYieldPercent() {
        return calculateYieldPercent();
    }

//    public BigDecimal getDPMO() {
//        return calculateDPMO();
//        return Dmpmo;
//    }

    public BigDecimal getDpmo() {
        //dpmo = calculateDPMO();
        return dpmo;
    }

    public void setDpmo(BigDecimal dpmo) {
        this.dpmo = dpmo;
    }
    
    /* formula: result = (totalDefects / (totalQty * totalOpportunityCount)) * 100 */
    private BigDecimal calculateDefectPercent() {
        BigDecimal result = BigDecimal.ZERO;
        
        try {
            if ((!isNull(totalDefects)) && (totalDefects.compareTo(result) > 0) && (totalOpportunityCount.compareTo(result) > 0)) {
                // we need to calc % to 2 decimal
                result = (totalDefects.divide(totalOpportunityCount, 4, BigDecimal.ROUND_HALF_UP)).multiply(BigDecimal.valueOf(100L));
            }
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance Quality Defect Percentage");
        }
        
        return result;
    }
    
    /* formula: result = 100 - DefectPercent */
    private BigDecimal calculateYieldPercent() {
        BigDecimal result = BigDecimal.ZERO;
        
        try {
            result = (new BigDecimal(100L)).subtract(calculateDefectPercent());
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance Quality Yield Percentage");
        }
       
        return result;
    }
    
    /* formula: result = (totalDefects / (totalQty * totalOpportunityCount)) * 1 million 
                    or calculateDefectPercent * 10,000 */
//    private BigDecimal calculateDPMO() {
//        BigDecimal result = BigDecimal.ZERO;
//
//        try {
//            result = (calculateDefectPercent().multiply(BigDecimal.valueOf(10_000L)));
//        }
//        catch (ArithmeticException e) {
//            e.printStackTrace();
//            logger.error("Error on calculating Supplier Performance Quality DPMO");
//        }
//
//        return result;
//    }
    
    @Override
    public SpRIQuality clone() throws CloneNotSupportedException {
        SpRIQuality clonedObj = (SpRIQuality) super.clone();
        clonedObj.qualityPieces = this.qualityPieces.clone();
        clonedObj.qualityLots = this.qualityLots.clone();
        return clonedObj; 
    }
}
