// LINT_TAG F330F8F726FDDAF67DF76CE1150F1EDACF653FC6DA39C854E1A40DE156BC5D06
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
public class BaseVendorRate extends DomainBase {

     private String VNumber;
     private long RYr;
     private long RMnt;
     private String activity;
     private BigDecimal BC;
     private BigDecimal LT;
     private BigDecimal QR;
     private BigDecimal DR;
     private BigDecimal PR;
     private BigDecimal OR;
     private BigDecimal qtyAcc;
     private BigDecimal qtyRej;
     private BigDecimal qtyTotal;
     private BigDecimal qtyPercentAcc;
     private BigDecimal lotAcc;
     private BigDecimal lotRej;
     private BigDecimal lotPercentAcc;
     private BigDecimal qtyEarly;
     private BigDecimal qtyLate;
     private BigDecimal percentEarly;
     private BigDecimal percentLate;
     private BigDecimal riDelivery;
     private BigDecimal riQuality;
     private BigDecimal ncQty;
     private BigDecimal ncQtyPcs;
     private BigDecimal ncQtyProd;
     private BigDecimal ncQtyPcsProd;
     private BigDecimal ncReceiving;
     private BigDecimal ncProduction;
     private BigDecimal caLateAction;
     private BigDecimal caLateResponse;
     private BigDecimal caTotal;
     private BigDecimal caRate;
     private BigDecimal QOverall;
     private BigDecimal q3Month;
     private BigDecimal q12Month;
     private BigDecimal overall;
     private BigDecimal o3Month;
     private BigDecimal o12Month;
     private BigDecimal lotEarly;
     private BigDecimal lotLate;
     private BigDecimal lotTotal;
     private BigDecimal o6Month;
     private BigDecimal q6Month;
     private String businessUnit;
     private BigDecimal caPenalty;
     private String srCategory;
     private long srCategoryRev;
     private String siteCode;

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public long getRYr() {
        return RYr;
    }

    public void setRYr(long RYr) {
        this.RYr = RYr;
    }

    public long getRMnt() {
        return RMnt;
    }

    public void setRMnt(long RMnt) {
        this.RMnt = RMnt;
    }

    public String getActivity() {
        return activity;
    }

    public void setActivity(String activity) {
        this.activity = activity;
    }

    public BigDecimal getBC() {
        return BC;
    }

    public void setBC(BigDecimal BC) {
        this.BC = BC;
    }

    public BigDecimal getLT() {
        return LT;
    }

    public void setLT(BigDecimal LT) {
        this.LT = LT;
    }

    public BigDecimal getQR() {
        return QR;
    }

    public void setQR(BigDecimal QR) {
        this.QR = QR;
    }

    public BigDecimal getDR() {
        return DR;
    }

    public void setDR(BigDecimal DR) {
        this.DR = DR;
    }

    public BigDecimal getPR() {
        return PR;
    }

    public void setPR(BigDecimal PR) {
        this.PR = PR;
    }

    public BigDecimal getOR() {
        return OR;
    }

    public void setOR(BigDecimal OR) {
        this.OR = OR;
    }

    public BigDecimal getQtyAcc() {
        return qtyAcc;
    }

    public void setQtyAcc(BigDecimal qtyAcc) {
        this.qtyAcc = qtyAcc;
    }

    public BigDecimal getQtyRej() {
        return qtyRej;
    }

    public void setQtyRej(BigDecimal qtyRej) {
        this.qtyRej = qtyRej;
    }

    public BigDecimal getQtyTotal() {
        return qtyTotal;
    }

    public void setQtyTotal(BigDecimal qtyTotal) {
        this.qtyTotal = qtyTotal;
    }

    public BigDecimal getQtyPercentAcc() {
        return qtyPercentAcc;
    }

    public void setQtyPercentAcc(BigDecimal qtyPercentAcc) {
        this.qtyPercentAcc = qtyPercentAcc;
    }

    public BigDecimal getLotAcc() {
        return lotAcc;
    }

    public void setLotAcc(BigDecimal lotAcc) {
        this.lotAcc = lotAcc;
    }

    public BigDecimal getLotRej() {
        return lotRej;
    }

    public void setLotRej(BigDecimal lotRej) {
        this.lotRej = lotRej;
    }

    public BigDecimal getLotPercentAcc() {
        return lotPercentAcc;
    }

    public void setLotPercentAcc(BigDecimal lotPercentAcc) {
        this.lotPercentAcc = lotPercentAcc;
    }

    public BigDecimal getQtyEarly() {
        return qtyEarly;
    }

    public void setQtyEarly(BigDecimal qtyEarly) {
        this.qtyEarly = qtyEarly;
    }

    public BigDecimal getQtyLate() {
        return qtyLate;
    }

    public void setQtyLate(BigDecimal qtyLate) {
        this.qtyLate = qtyLate;
    }

    public BigDecimal getPercentEarly() {
        return percentEarly;
    }

    public void setPercentEarly(BigDecimal percentEarly) {
        this.percentEarly = percentEarly;
    }

    public BigDecimal getPercentLate() {
        return percentLate;
    }

    public void setPercentLate(BigDecimal percentLate) {
        this.percentLate = percentLate;
    }

    public BigDecimal getRiDelivery() {
        return riDelivery;
    }

    public void setRiDelivery(BigDecimal riDelivery) {
        this.riDelivery = riDelivery;
    }

    public BigDecimal getRiQuality() {
        return riQuality;
    }

    public void setRiQuality(BigDecimal riQuality) {
        this.riQuality = riQuality;
    }

    public BigDecimal getNcQty() {
        return ncQty;
    }

    public void setNcQty(BigDecimal ncQty) {
        this.ncQty = ncQty;
    }

    public BigDecimal getNcQtyPcs() {
        return ncQtyPcs;
    }

    public void setNcQtyPcs(BigDecimal ncQtyPcs) {
        this.ncQtyPcs = ncQtyPcs;
    }

    public BigDecimal getNcQtyProd() {
        return ncQtyProd;
    }

    public void setNcQtyProd(BigDecimal ncQtyProd) {
        this.ncQtyProd = ncQtyProd;
    }

    public BigDecimal getNcQtyPcsProd() {
        return ncQtyPcsProd;
    }

    public void setNcQtyPcsProd(BigDecimal ncQtyPcsProd) {
        this.ncQtyPcsProd = ncQtyPcsProd;
    }

    public BigDecimal getNcReceiving() {
        return ncReceiving;
    }

    public void setNcReceiving(BigDecimal ncReceiving) {
        this.ncReceiving = ncReceiving;
    }

    public BigDecimal getNcProduction() {
        return ncProduction;
    }

    public void setNcProduction(BigDecimal ncProduction) {
        this.ncProduction = ncProduction;
    }

    public BigDecimal getCaLateAction() {
        return caLateAction;
    }

    public void setCaLateAction(BigDecimal caLateAction) {
        this.caLateAction = caLateAction;
    }

    public BigDecimal getCaLateResponse() {
        return caLateResponse;
    }

    public void setCaLateResponse(BigDecimal caLateResponse) {
        this.caLateResponse = caLateResponse;
    }

    public BigDecimal getCaTotal() {
        return caTotal;
    }

    public void setCaTotal(BigDecimal caTotal) {
        this.caTotal = caTotal;
    }

    public BigDecimal getCaRate() {
        return caRate;
    }

    public void setCaRate(BigDecimal caRate) {
        this.caRate = caRate;
    }

    public BigDecimal getQOverall() {
        return QOverall;
    }

    public void setQOverall(BigDecimal QOverall) {
        this.QOverall = QOverall;
    }

    public BigDecimal getQ3Month() {
        return q3Month;
    }

    public void setQ3Month(BigDecimal q3Month) {
        this.q3Month = q3Month;
    }

    public BigDecimal getQ12Month() {
        return q12Month;
    }

    public void setQ12Month(BigDecimal q12Month) {
        this.q12Month = q12Month;
    }

    public BigDecimal getOverall() {
        return overall;
    }

    public void setOverall(BigDecimal overall) {
        this.overall = overall;
    }

    public BigDecimal getO3Month() {
        return o3Month;
    }

    public void setO3Month(BigDecimal o3Month) {
        this.o3Month = o3Month;
    }

    public BigDecimal getO12Month() {
        return o12Month;
    }

    public void setO12Month(BigDecimal o12Month) {
        this.o12Month = o12Month;
    }

    public BigDecimal getLotEarly() {
        return lotEarly;
    }

    public void setLotEarly(BigDecimal lotEarly) {
        this.lotEarly = lotEarly;
    }

    public BigDecimal getLotLate() {
        return lotLate;
    }

    public void setLotLate(BigDecimal lotLate) {
        this.lotLate = lotLate;
    }

    public BigDecimal getLotTotal() {
        return lotTotal;
    }

    public void setLotTotal(BigDecimal lotTotal) {
        this.lotTotal = lotTotal;
    }

    public BigDecimal getO6Month() {
        return o6Month;
    }

    public void setO6Month(BigDecimal o6Month) {
        this.o6Month = o6Month;
    }

    public BigDecimal getQ6Month() {
        return q6Month;
    }

    public void setQ6Month(BigDecimal q6Month) {
        this.q6Month = q6Month;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public BigDecimal getCaPenalty() {
        return caPenalty;
    }

    public void setCaPenalty(BigDecimal caPenalty) {
        this.caPenalty = caPenalty;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public long getSrCategoryRev() {
        return srCategoryRev;
    }

    public void setSrCategoryRev(long srCategoryRev) {
        this.srCategoryRev = srCategoryRev;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

     
}
