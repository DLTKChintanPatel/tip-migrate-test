// LINT_TAG D70101D0326C877FF703FE33DA10C1BF3B4AFAAF23660C2AEFA74F68FC28ED5D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class SRVendorRateQmDTO {

    private String VNumber;
    private BigDecimal RYr;
    private BigDecimal RMnt;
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
    private BigDecimal srCategoryRev;
    private String siteCode;
    private BigDecimal srVendorRatePk;

    private BigDecimal ncOverallLots;
    private BigDecimal ncOverallPieces;
    private BigDecimal ncOverallFinal;
    private BigDecimal caTaskPlanLateAction;

    private BigDecimal poQtyOrdered;
    private BigDecimal poQtyReceived;
    private BigDecimal poQtyOutstanding;
    private BigDecimal poQtyEarly;
    private BigDecimal poQtyLate;
    private BigDecimal poPercentOutstanding;
    private BigDecimal poPercentEarly;
    private BigDecimal poPercentLate;
    private BigDecimal poDelivery;

     public SRVendorRateQmDTO() {
         
     }
    public SRVendorRateQmDTO(Object[] element) {

        this.VNumber = (String) element[0];
        this.RYr = (BigDecimal) element[1];
        this.RMnt = (BigDecimal) element[2];
        this.activity = (String) element[3];
        this.BC = (BigDecimal) element[4];
        this.LT = (BigDecimal) element[5];
        this.QR = (BigDecimal) element[6];
        this.DR = (BigDecimal) element[7];
        this.PR = (BigDecimal) element[8];
        this.OR = (BigDecimal) element[9];

        this.qtyAcc = (BigDecimal) element[10];
        this.qtyRej = (BigDecimal) element[11];
        this.qtyTotal = (BigDecimal) element[12];
        this.qtyPercentAcc = (BigDecimal) element[13];
        this.lotAcc = (BigDecimal) element[14];
        this.lotRej = (BigDecimal) element[15];
        this.lotPercentAcc = (BigDecimal) element[16];
        this.qtyEarly = (BigDecimal) element[17];
        this.qtyLate = (BigDecimal) element[18];
        this.percentEarly = (BigDecimal) element[19];
        this.percentLate = (BigDecimal) element[20];
        this.riDelivery = (BigDecimal) element[21];
        this.riQuality = (BigDecimal) element[22];
        this.ncQty = (BigDecimal) element[23];
        this.ncQtyPcs = (BigDecimal) element[24];
        this.ncQtyProd = (BigDecimal) element[25];
        this.ncQtyPcsProd = (BigDecimal) element[26];
        this.ncReceiving = (BigDecimal) element[27];
        this.ncProduction = (BigDecimal) element[28];
        this.caLateAction = (BigDecimal) element[29];
        this.caLateResponse = (BigDecimal) element[30];

        this.caTotal = (BigDecimal) element[31];
        this.caRate = (BigDecimal) element[32];
        this.QOverall = (BigDecimal) element[33];
        this.q3Month = (BigDecimal) element[34];
        this.q12Month = (BigDecimal) element[35];
        this.overall = (BigDecimal) element[36];
        this.o3Month = (BigDecimal) element[37];
        this.o12Month = (BigDecimal) element[38];
        this.lotEarly = (BigDecimal) element[39];
        this.lotLate = (BigDecimal) element[40];
        this.lotTotal = (BigDecimal) element[41];
        this.o6Month = (BigDecimal) element[42];
        this.q6Month = (BigDecimal) element[43];
        this.businessUnit = (String) element[44];
        this.caPenalty = (BigDecimal) element[45];
        this.srCategory = (String) element[46];
        this.srCategoryRev = (BigDecimal) element[47];
        this.siteCode = (String) element[48];
        this.srVendorRatePk = (BigDecimal) element[49];

        this.ncOverallLots = (BigDecimal) element[50];
        this.ncOverallPieces = (BigDecimal) element[51];
        this.ncOverallFinal = (BigDecimal) element[52];
        this.caTaskPlanLateAction = (BigDecimal) element[53];
        this.poQtyOrdered = (BigDecimal) element[54];
        this.poQtyReceived = (BigDecimal) element[55];
        this.poQtyOutstanding = (BigDecimal) element[56];

        this.poQtyEarly = (BigDecimal) element[57];
        this.poQtyLate = (BigDecimal) element[58];
        this.poPercentOutstanding = (BigDecimal) element[59];
        this.poPercentEarly = (BigDecimal) element[60];
        this.poPercentLate = (BigDecimal) element[61];
        this.poDelivery = (BigDecimal) element[62];

    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public BigDecimal getRYr() {
        return RYr;
    }

    public void setRYr(BigDecimal RYr) {
        this.RYr = RYr;
    }

    public BigDecimal getRMnt() {
        return RMnt;
    }

    public void setRMnt(BigDecimal RMnt) {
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

    public BigDecimal getSrCategoryRev() {
        return srCategoryRev;
    }

    public void setSrCategoryRev(BigDecimal srCategoryRev) {
        this.srCategoryRev = srCategoryRev;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public BigDecimal getSrVendorRatePk() {
        return srVendorRatePk;
    }

    public void setSrVendorRatePk(BigDecimal srVendorRatePk) {
        this.srVendorRatePk = srVendorRatePk;
    }

    public BigDecimal getNcOverallLots() {
        return ncOverallLots;
    }

    public void setNcOverallLots(BigDecimal ncOverallLots) {
        this.ncOverallLots = ncOverallLots;
    }

    public BigDecimal getNcOverallPieces() {
        return ncOverallPieces;
    }

    public void setNcOverallPieces(BigDecimal ncOverallPieces) {
        this.ncOverallPieces = ncOverallPieces;
    }

    public BigDecimal getNcOverallFinal() {
        return ncOverallFinal;
    }

    public void setNcOverallFinal(BigDecimal ncOverallFinal) {
        this.ncOverallFinal = ncOverallFinal;
    }

    public BigDecimal getCaTaskPlanLateAction() {
        return caTaskPlanLateAction;
    }

    public void setCaTaskPlanLateAction(BigDecimal caTaskPlanLateAction) {
        this.caTaskPlanLateAction = caTaskPlanLateAction;
    }

    public BigDecimal getPoQtyOrdered() {
        return poQtyOrdered;
    }

    public void setPoQtyOrdered(BigDecimal poQtyOrdered) {
        this.poQtyOrdered = poQtyOrdered;
    }

    public BigDecimal getPoQtyReceived() {
        return poQtyReceived;
    }

    public void setPoQtyReceived(BigDecimal poQtyReceived) {
        this.poQtyReceived = poQtyReceived;
    }

    public BigDecimal getPoQtyOutstanding() {
        return poQtyOutstanding;
    }

    public void setPoQtyOutstanding(BigDecimal poQtyOutstanding) {
        this.poQtyOutstanding = poQtyOutstanding;
    }

    public BigDecimal getPoQtyEarly() {
        return poQtyEarly;
    }

    public void setPoQtyEarly(BigDecimal poQtyEarly) {
        this.poQtyEarly = poQtyEarly;
    }

    public BigDecimal getPoQtyLate() {
        return poQtyLate;
    }

    public void setPoQtyLate(BigDecimal poQtyLate) {
        this.poQtyLate = poQtyLate;
    }

    public BigDecimal getPoPercentOutstanding() {
        return poPercentOutstanding;
    }

    public void setPoPercentOutstanding(BigDecimal poPercentOutstanding) {
        this.poPercentOutstanding = poPercentOutstanding;
    }

    public BigDecimal getPoPercentEarly() {
        return poPercentEarly;
    }

    public void setPoPercentEarly(BigDecimal poPercentEarly) {
        this.poPercentEarly = poPercentEarly;
    }

    public BigDecimal getPoPercentLate() {
        return poPercentLate;
    }

    public void setPoPercentLate(BigDecimal poPercentLate) {
        this.poPercentLate = poPercentLate;
    }

    public BigDecimal getPoDelivery() {
        return poDelivery;
    }

    public void setPoDelivery(BigDecimal poDelivery) {
        this.poDelivery = poDelivery;
    }

}
