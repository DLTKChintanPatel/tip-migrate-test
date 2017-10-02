/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

/**
 *
 * @author mob
 */
public class SpBlendMonthMatrix {
    
    /* Delivery */
    private BigDecimal receivingDeliveryWeight;             /* Settings: Receiving Delivery Rating Weight */
    private BigDecimal receivingDeliveryRate;               /* Rate: Receiving Delivery Rating */
    private BigDecimal poLineDeliveryWeight;                /* Settings: PO Delivery Rating Weight */
    private BigDecimal poLineDeliveryRate;                  /* Rate: PO Delivery Rating */
    
    /* Quality */
    private BigDecimal qualitativeAnalysisWeight;           /* Settings: Quality Analysis Rating Weight */
    private BigDecimal qualitativeAnalysisRate;             /* Rate: Quality Analysis Rating */
    private BigDecimal qRiQual;                             /* Settings: RI Quality Rating Weight */
    private BigDecimal qRiQualRate;                         /* Rate: RI Quality Rating */
    private BigDecimal finalNcRatingWeight;                 /* Settings: Final NC Rating Weight */
    private BigDecimal finalNcRate;                         /* Rate: Final NC Rating */
    private BigDecimal qCa;                                 /* Settings: Final CA Rating Weight */
    private BigDecimal qCaRate;                             /* Rate: Final CA Rating */
    private BigDecimal dpmoWeight;                          /* Settings: Final CA Rating Weight */
    private BigDecimal dpmoRate;                            /* Rate: Final CA Rating */
    
    /* Overall */
    private BigDecimal RRiDel;                              /* Settings: Receiving Delivery Rating Weight */
    private BigDecimal RRiDelRate;                          /* Rate: Receiving Delivery Rating */
    private BigDecimal poLineDeliveryWeightOverall;         /* Settings: PO Line Delivery Rating Weight */
    private BigDecimal poLineDeliveryRateOverall;           /* Rate: PO Line Delivery Rating */
    private BigDecimal qualitativeAnalysisWeightOverall;    /* Settings: Quality Analysis Rating Weight */
    private BigDecimal qualitativeAnalysisRateOverall;      /* Rate: Quality Analysis Rating */
    private BigDecimal RRiQual;                             /* Settings: RI Quality Rating Weight */
    private BigDecimal RRiQualRate;                         /* Rate: RI Quality Rating */
    private BigDecimal finalNcRatingWeightOverall;          /* Settings: Final NC Rating Weight */
    private BigDecimal finalNcRatingRateOverall;            /* Rate: Final NC Rating */
    private BigDecimal RCa;                                 /* Settings: Final CA Rating Weight */
    private BigDecimal RCaRate;                             /* Rate: Final CA Rating */
    private BigDecimal dpmoWeightOverall;                   /* Settings: Defects Per Million Rating Weight */
    private BigDecimal dpmoRateOverall;                     /* Rate: Defects Per Million Rating */
    
    /* Result */
    private BigDecimal riDeliveryResult;                    
    private BigDecimal riQualityResult;                     
    private BigDecimal poDeliveryResult;                    
    private BigDecimal dpmoResult;                    
    private BigDecimal ncResult;                    
    private BigDecimal caResult;                    
    private BigDecimal qualitativeResult;

    public BigDecimal getReceivingDeliveryWeight() {
        return receivingDeliveryWeight;
    }

    public void setReceivingDeliveryWeight(BigDecimal receivingDeliveryWeight) {
        this.receivingDeliveryWeight = receivingDeliveryWeight;
    }

    public BigDecimal getReceivingDeliveryRate() {
        return receivingDeliveryRate;
    }

    public void setReceivingDeliveryRate(BigDecimal receivingDeliveryRate) {
        this.receivingDeliveryRate = receivingDeliveryRate;
    }

    public BigDecimal getPoLineDeliveryWeight() {
        return poLineDeliveryWeight;
    }

    public void setPoLineDeliveryWeight(BigDecimal poLineDeliveryWeight) {
        this.poLineDeliveryWeight = poLineDeliveryWeight;
    }

    public BigDecimal getPoLineDeliveryRate() {
        return poLineDeliveryRate;
    }

    public void setPoLineDeliveryRate(BigDecimal poLineDeliveryRate) {
        this.poLineDeliveryRate = poLineDeliveryRate;
    }

    public BigDecimal getQualitativeAnalysisWeight() {
        return qualitativeAnalysisWeight;
    }

    public void setQualitativeAnalysisWeight(BigDecimal qualitativeAnalysisWeight) {
        this.qualitativeAnalysisWeight = qualitativeAnalysisWeight;
    }

    public BigDecimal getQualitativeAnalysisRate() {
        return qualitativeAnalysisRate;
    }

    public void setQualitativeAnalysisRate(BigDecimal qualitativeAnalysisRate) {
        this.qualitativeAnalysisRate = qualitativeAnalysisRate;
    }

    public BigDecimal getqRiQual() {
        return qRiQual;
    }

    public void setqRiQual(BigDecimal qRiQual) {
        this.qRiQual = qRiQual;
    }

    public BigDecimal getqRiQualRate() {
        return qRiQualRate;
    }

    public void setqRiQualRate(BigDecimal qRiQualRate) {
        this.qRiQualRate = qRiQualRate;
    }

    public BigDecimal getFinalNcRatingWeight() {
        return finalNcRatingWeight;
    }

    public void setFinalNcRatingWeight(BigDecimal finalNcRatingWeight) {
        this.finalNcRatingWeight = finalNcRatingWeight;
    }

    public BigDecimal getFinalNcRate() {
        return finalNcRate;
    }

    public void setFinalNcRate(BigDecimal finalNcRate) {
        this.finalNcRate = finalNcRate;
    }

    public BigDecimal getqCa() {
        return qCa;
    }

    public void setqCa(BigDecimal qCa) {
        this.qCa = qCa;
    }

    public BigDecimal getqCaRate() {
        return qCaRate;
    }

    public void setqCaRate(BigDecimal qCaRate) {
        this.qCaRate = qCaRate;
    }

    public BigDecimal getDpmoWeight() {
        return dpmoWeight;
    }

    public void setDpmoWeight(BigDecimal dpmoWeight) {
        this.dpmoWeight = dpmoWeight;
    }

    public BigDecimal getDpmoRate() {
        return dpmoRate;
    }

    public void setDpmoRate(BigDecimal dpmoRate) {
        this.dpmoRate = dpmoRate;
    }

    public BigDecimal getRRiDel() {
        return RRiDel;
    }

    public void setRRiDel(BigDecimal RRiDel) {
        this.RRiDel = RRiDel;
    }

    public BigDecimal getRRiDelRate() {
        return RRiDelRate;
    }

    public void setRRiDelRate(BigDecimal RRiDelRate) {
        this.RRiDelRate = RRiDelRate;
    }

    public BigDecimal getPoLineDeliveryWeightOverall() {
        return poLineDeliveryWeightOverall;
    }

    public void setPoLineDeliveryWeightOverall(BigDecimal poLineDeliveryWeightOverall) {
        this.poLineDeliveryWeightOverall = poLineDeliveryWeightOverall;
    }

    public BigDecimal getPoLineDeliveryRateOverall() {
        return poLineDeliveryRateOverall;
    }

    public void setPoLineDeliveryRateOverall(BigDecimal poLineDeliveryRateOverall) {
        this.poLineDeliveryRateOverall = poLineDeliveryRateOverall;
    }

    public BigDecimal getQualitativeAnalysisWeightOverall() {
        return qualitativeAnalysisWeightOverall;
    }

    public void setQualitativeAnalysisWeightOverall(BigDecimal qualitativeAnalysisWeightOverall) {
        this.qualitativeAnalysisWeightOverall = qualitativeAnalysisWeightOverall;
    }

    public BigDecimal getQualitativeAnalysisRateOverall() {
        return qualitativeAnalysisRateOverall;
    }

    public void setQualitativeAnalysisRateOverall(BigDecimal qualitativeAnalysisRateOverall) {
        this.qualitativeAnalysisRateOverall = qualitativeAnalysisRateOverall;
    }

    public BigDecimal getRRiQual() {
        return RRiQual;
    }

    public void setRRiQual(BigDecimal RRiQual) {
        this.RRiQual = RRiQual;
    }

    public BigDecimal getRRiQualRate() {
        return RRiQualRate;
    }

    public void setRRiQualRate(BigDecimal RRiQualRate) {
        this.RRiQualRate = RRiQualRate;
    }

    public BigDecimal getFinalNcRatingWeightOverall() {
        return finalNcRatingWeightOverall;
    }

    public void setFinalNcRatingWeightOverall(BigDecimal finalNcRatingWeightOverall) {
        this.finalNcRatingWeightOverall = finalNcRatingWeightOverall;
    }

    public BigDecimal getFinalNcRatingRateOverall() {
        return finalNcRatingRateOverall;
    }

    public void setFinalNcRatingRateOverall(BigDecimal finalNcRatingRateOverall) {
        this.finalNcRatingRateOverall = finalNcRatingRateOverall;
    }

    public BigDecimal getRCa() {
        return RCa;
    }

    public void setRCa(BigDecimal RCa) {
        this.RCa = RCa;
    }

    public BigDecimal getRCaRate() {
        return RCaRate;
    }

    public void setRCaRate(BigDecimal RCaRate) {
        this.RCaRate = RCaRate;
    }

    public BigDecimal getDpmoWeightOverall() {
        return dpmoWeightOverall;
    }

    public void setDpmoWeightOverall(BigDecimal dpmoWeightOverall) {
        this.dpmoWeightOverall = dpmoWeightOverall;
    }

    public BigDecimal getDpmoRateOverall() {
        return dpmoRateOverall;
    }

    public void setDpmoRateOverall(BigDecimal dpmoRateOverall) {
        this.dpmoRateOverall = dpmoRateOverall;
    }

    public BigDecimal getRiQualityResult() {
        return riQualityResult;
    }

    public void setRiQualityResult(BigDecimal riQualityResult) {
        this.riQualityResult = riQualityResult;
    }

    public BigDecimal getRiDeliveryResult() {
        return riDeliveryResult;
    }

    public void setRiDeliveryResult(BigDecimal riDeliveryResult) {
        this.riDeliveryResult = riDeliveryResult;
    }

    public BigDecimal getPoDeliveryResult() {
        return poDeliveryResult;
    }

    public void setPoDeliveryResult(BigDecimal poDeliveryResult) {
        this.poDeliveryResult = poDeliveryResult;
    }

    public BigDecimal getDpmoResult() {
        return dpmoResult;
    }

    public void setDpmoResult(BigDecimal dpmoResult) {
        this.dpmoResult = dpmoResult;
    }

    public BigDecimal getNcResult() {
        return ncResult;
    }

    public void setNcResult(BigDecimal ncResult) {
        this.ncResult = ncResult;
    }

    public BigDecimal getCaResult() {
        return caResult;
    }

    public void setCaResult(BigDecimal caResult) {
        this.caResult = caResult;
    }

    public BigDecimal getQualitativeResult() {
        return qualitativeResult;
    }

    public void setQualitativeResult(BigDecimal qualitativeResult) {
        this.qualitativeResult = qualitativeResult;
    }
    
    
    
}
