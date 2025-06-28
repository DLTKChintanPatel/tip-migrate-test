// LINT_TAG E0D8F3729DECB63EA10A2F1196BCA73F3B85F5D6809F8711F7DC27E5D3E2F7FD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE;
import java.math.BigDecimal;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mwi
 */

//Supplier Performance: Quality
public class SpNcRate implements Cloneable{
    
    final static Logger logger = LogManager.getLogger(SpNcRate.class);
    
    private BigDecimal totalPieces = BigDecimal.ZERO;
    private BigDecimal totalLots = BigDecimal.ZERO;
    private BigDecimal ncPcsEval = BigDecimal.ZERO;
    private BigDecimal ncLotsEval = BigDecimal.ZERO;
    private BigDecimal wtPcs = BigDecimal.ZERO;
    private BigDecimal wtlots = BigDecimal.ZERO;
    private BigDecimal trueRating = BigDecimal.valueOf(100);  //default tp 100 for no activity or dormant
    private BigDecimal finalRating = trueRating;
    private SUPPLIER_PERFORMANCE_ACTIVITY_TYPE activity = SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE;

    public BigDecimal getTotalPieces() {
        return totalPieces;
    }

    public void setTotalPieces(BigDecimal totalPieces) {
        this.totalPieces = totalPieces;
    }

    public BigDecimal getTotalLots() {
        return totalLots;
    }

    public void setTotalLots(BigDecimal totalLots) {
        this.totalLots = totalLots;
    }

    public BigDecimal getNcPcsEval() {
        return ncPcsEval;
    }

    public void setNcPcsEval(BigDecimal ncPcsEval) {
        this.ncPcsEval = ncPcsEval;
    }

    public BigDecimal getNcLotsEval() {
        return ncLotsEval;
    }

    public void setNcLotsEval(BigDecimal ncLotsEval) {
        this.ncLotsEval = ncLotsEval;
    }

    public BigDecimal getWtPcs() {
        return wtPcs;
    }

    public void setWtPcs(BigDecimal wtPcs) {
        this.wtPcs = wtPcs;
    }

    public BigDecimal getWtlots() {
        return wtlots;
    }

    public void setWtlots(BigDecimal wtlots) {
        this.wtlots = wtlots;
    }

    public BigDecimal getTrueRating() {
        return trueRating;
    }

    public void setTrueRating(BigDecimal trueRating) {
        this.trueRating = trueRating;
    }

    public BigDecimal getFinalRating() {
        return finalRating;
    }

    public void setFinalRating(BigDecimal finalRating) {
        this.finalRating = finalRating;
    }

    public SUPPLIER_PERFORMANCE_ACTIVITY_TYPE getActivity() {
        return activity;
    }

    public void setActivity(SUPPLIER_PERFORMANCE_ACTIVITY_TYPE activity) {
        this.activity = activity;
    }
    
    @Override
    public SpNcRate clone() throws CloneNotSupportedException {
        SpNcRate clonedObj = (SpNcRate) super.clone();
        return clonedObj; 
    }
    
}