// LINT_TAG A6F2CC9B788753CF4A9B96459C756ED2444F92D6328C846C3F0E69F0D4E3EA73
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */
public class SupplierRating {
    
    private String businessUnit;
    private String supplier;
    private String siteCode;
    private long ratingMonth;
    private long ratingYear;
    
    /* Ri Quality */
    private BigDecimal piecesAccept;
    private BigDecimal piecesReject;
    private BigDecimal piecesPercentAccept;
    private BigDecimal lotAccept;
    private BigDecimal lotReject;
    private BigDecimal lotPercentAccept;
    private BigDecimal riQuality;
    
    /* Ri Delivery */
    private BigDecimal piecesTotal;
    private BigDecimal piecesEarly;
    private BigDecimal piecesLate;
    private BigDecimal lotTotal;
    private BigDecimal lotEarly;
    private BigDecimal lotLate;
    private BigDecimal percentEarly;
    private BigDecimal percentLate;
    private BigDecimal riDelivery;

    /* Po Delivery */
    private BigDecimal poQtyOrdered;
    private BigDecimal poQtyReceived;
    private BigDecimal poQtyOutstanding;
    private BigDecimal poQtyEarly;
    private BigDecimal poQtyLate;
    private BigDecimal poPercentOutstanding;
    private BigDecimal poPercentEarly;
    private BigDecimal poPercentLate;
    private BigDecimal poDelivery;
    
    /* Nc */
    private BigDecimal ncOverallPieces;
    private BigDecimal ncOverallLots;
    private BigDecimal ncOverall;
    private BigDecimal ncOverallFinal;
    
    /* Ca */
    private BigDecimal caLateAction;
    private BigDecimal caTaskPlanLateAction;
    private BigDecimal caLateResponse;
    private BigDecimal caTotal;
    private BigDecimal caPenalty;
    private BigDecimal caRate;
    
    /* QMI */
    private BigDecimal qmiOverall;
    
    /* DPMO */
    private BigDecimal totalOpportunityCount;
    private BigDecimal totalReceivingQty;
    private BigDecimal totalDefectQty;
    private BigDecimal yieldPercent;
    private BigDecimal dpmo;
    
    /* Blended */
    /* Quality */
    private BigDecimal quality1Month;
    private BigDecimal quality3Month;
    private BigDecimal quality6Month;
    private BigDecimal quality12Month;
    /* Delivery */
    private BigDecimal delivery1Month;
    private BigDecimal delivery3Month;
    private BigDecimal delivery6Month;
    private BigDecimal delivery12Month;
    /* Overall */
    private BigDecimal overall1Month;
    private BigDecimal overall3Month;
    private BigDecimal overall6Month;
    private BigDecimal overall12Month;
    
    /* Activities */
    private String riActivity;
    private String riQualityActivity;
    private String poActivity;
    private String ncActivity;

    private String legacyActivity;

    /* Other rating types */
    private String partNumber;
    private String commodity;

    public SupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, Object[] queryResult) {
        this.businessUnit = ((String)queryResult[0]);
        this.supplier = ((String)queryResult[1]);
        this.siteCode = ((String)queryResult[2]);
        if (!isNull(queryResult[3])) {
            long rMnt = ((BigDecimal)queryResult[3]).longValue();
            this.ratingMonth = rMnt;
        }
        if (!isNull(queryResult[4])) {
            long rYr = ((BigDecimal)queryResult[4]).longValue();
            this.ratingYear = rYr;
        }
        
        this.piecesAccept = (BigDecimal)queryResult[5];
        this.piecesReject = (BigDecimal)queryResult[6];
        this.piecesPercentAccept= (BigDecimal)queryResult[7];
        this.lotAccept = (BigDecimal)queryResult[8];
        this.lotReject = (BigDecimal)queryResult[9];
        this.lotPercentAccept = (BigDecimal)queryResult[10];
        this.riQuality = (BigDecimal)queryResult[11];
        
        this.piecesTotal = (BigDecimal)queryResult[12];
        this.piecesEarly = (BigDecimal)queryResult[13];
        this.piecesLate = (BigDecimal)queryResult[14];
        this.lotTotal = (BigDecimal)queryResult[15];
        this.lotEarly =  (BigDecimal)queryResult[16];
        this.lotLate = (BigDecimal)queryResult[17];
        this.percentEarly = (BigDecimal)queryResult[18];
        this.percentLate = (BigDecimal)queryResult[19];
        this.riDelivery = (BigDecimal)queryResult[20];

        this.poQtyOrdered = (BigDecimal)queryResult[21];
        this.poQtyReceived = (BigDecimal)queryResult[22];
        this.poQtyOutstanding = (BigDecimal)queryResult[23];
        this.poQtyEarly = (BigDecimal)queryResult[24];
        this.poQtyLate = (BigDecimal)queryResult[25];
        this.poPercentOutstanding = (BigDecimal)queryResult[26];
        this.poPercentEarly = (BigDecimal)queryResult[27];
        this.poPercentLate = (BigDecimal)queryResult[28];
        this.poDelivery = (BigDecimal)queryResult[29];

        this.ncOverallPieces = (BigDecimal)queryResult[30];
        this.ncOverallLots = (BigDecimal)queryResult[31];
        this.ncOverall = (BigDecimal)queryResult[32];
        this.ncOverallFinal = (BigDecimal)queryResult[33];

        this.caLateAction = (BigDecimal)queryResult[34];
        this.caTaskPlanLateAction = (BigDecimal)queryResult[35];
        this.caLateResponse = (BigDecimal)queryResult[36];
        this.caTotal = (BigDecimal)queryResult[37];
        this.caPenalty = (BigDecimal)queryResult[38];
        this.caRate = (BigDecimal)queryResult[39];

        this.qmiOverall = (BigDecimal)queryResult[40];

        this.totalOpportunityCount = (BigDecimal)queryResult[41];
        this.totalReceivingQty = (BigDecimal)queryResult[42];
        this.totalDefectQty = (BigDecimal)queryResult[43];
        this.yieldPercent = (BigDecimal)queryResult[44];
        this.dpmo = (BigDecimal)queryResult[45];

        this.quality1Month = (BigDecimal)queryResult[46];
        this.quality3Month = (BigDecimal)queryResult[47];
        this.quality6Month = (BigDecimal)queryResult[48];
        this.quality12Month = (BigDecimal)queryResult[49];
        
        this.delivery1Month = (BigDecimal)queryResult[50];
        this.delivery3Month = (BigDecimal)queryResult[51];
        this.delivery6Month = (BigDecimal)queryResult[52];
        this.delivery12Month = (BigDecimal)queryResult[53];

        this.overall1Month = (BigDecimal)queryResult[54];
        this.overall3Month = (BigDecimal)queryResult[55];
        this.overall6Month = (BigDecimal)queryResult[56];
        this.overall12Month = (BigDecimal)queryResult[57];

        this.riActivity = (String)queryResult[58];
        this.poActivity = (String)queryResult[59];
        this.ncActivity = (String)queryResult[60];
        
        switch (calcType) {
            case PART_NUMBER:
                this.partNumber = (String)queryResult[61];
                break;
            case COMMODITY:
                this.commodity = (String)queryResult[62];
                break;
            default:
                break;
        }

        this.legacyActivity = (String)queryResult[63];
        this.riQualityActivity = (String)queryResult[64];
    }
    
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public long getRatingMonth() {
        return ratingMonth;
    }

    public void setRatingMonth(long ratingMonth) {
        this.ratingMonth = ratingMonth;
    }

    public long getRatingYear() {
        return ratingYear;
    }

    public void setRatingYear(long ratingYear) {
        this.ratingYear = ratingYear;
    }

    public BigDecimal getPiecesAccept() {
        return piecesAccept;
    }

    public void setPiecesAccept(BigDecimal piecesAccept) {
        this.piecesAccept = piecesAccept;
    }

    public BigDecimal getPiecesReject() {
        return piecesReject;
    }

    public void setPiecesReject(BigDecimal piecesReject) {
        this.piecesReject = piecesReject;
    }

    public BigDecimal getPiecesPercentAccept() {
        return piecesPercentAccept;
    }

    public void setPiecesPercentAccept(BigDecimal piecesPercentAccept) {
        this.piecesPercentAccept = piecesPercentAccept;
    }

    public BigDecimal getLotAccept() {
        return lotAccept;
    }

    public void setLotAccept(BigDecimal lotAccept) {
        this.lotAccept = lotAccept;
    }

    public BigDecimal getLotReject() {
        return lotReject;
    }

    public void setLotReject(BigDecimal lotReject) {
        this.lotReject = lotReject;
    }

    public BigDecimal getLotPercentAccept() {
        return lotPercentAccept;
    }

    public void setLotPercentAccept(BigDecimal lotPercentAccept) {
        this.lotPercentAccept = lotPercentAccept;
    }

    public BigDecimal getRiQuality() {
        return riQuality;
    }

    public void setRiQuality(BigDecimal riQuality) {
        this.riQuality = riQuality;
    }

    public BigDecimal getPiecesTotal() {
        return piecesTotal;
    }

    public void setPiecesTotal(BigDecimal piecesTotal) {
        this.piecesTotal = piecesTotal;
    }

    public BigDecimal getPiecesEarly() {
        return piecesEarly;
    }

    public void setPiecesEarly(BigDecimal piecesEarly) {
        this.piecesEarly = piecesEarly;
    }

    public BigDecimal getPiecesLate() {
        return piecesLate;
    }

    public void setPiecesLate(BigDecimal piecesLate) {
        this.piecesLate = piecesLate;
    }

    public BigDecimal getLotTotal() {
        return lotTotal;
    }

    public void setLotTotal(BigDecimal lotTotal) {
        this.lotTotal = lotTotal;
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

    public BigDecimal getNcOverallPieces() {
        return ncOverallPieces;
    }

    public void setNcOverallPieces(BigDecimal ncOverallPieces) {
        this.ncOverallPieces = ncOverallPieces;
    }

    public BigDecimal getNcOverallLots() {
        return ncOverallLots;
    }

    public void setNcOverallLots(BigDecimal ncOverallLots) {
        this.ncOverallLots = ncOverallLots;
    }

    public BigDecimal getNcOverall() {
        return ncOverall;
    }

    public void setNcOverall(BigDecimal ncOverall) {
        this.ncOverall = ncOverall;
    }

    public BigDecimal getNcOverallFinal() {
        return ncOverallFinal;
    }

    public void setNcOverallFinal(BigDecimal ncOverallFinal) {
        this.ncOverallFinal = ncOverallFinal;
    }

    public BigDecimal getCaLateAction() {
        return caLateAction;
    }

    public void setCaLateAction(BigDecimal caLateAction) {
        this.caLateAction = caLateAction;
    }

    public BigDecimal getCaTaskPlanLateAction() {
        return caTaskPlanLateAction;
    }

    public void setCaTaskPlanLateAction(BigDecimal caTaskPlanLateAction) {
        this.caTaskPlanLateAction = caTaskPlanLateAction;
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

    public BigDecimal getCaPenalty() {
        return caPenalty;
    }

    public void setCaPenalty(BigDecimal caPenalty) {
        this.caPenalty = caPenalty;
    }

    public BigDecimal getCaRate() {
        return caRate;
    }

    public void setCaRate(BigDecimal caRate) {
        this.caRate = caRate;
    }

    public BigDecimal getQmiOverall() {
        return qmiOverall;
    }

    public void setQmiOverall(BigDecimal qmiOverall) {
        this.qmiOverall = qmiOverall;
    }

    public BigDecimal getTotalOpportunityCount() {
        return totalOpportunityCount;
    }

    public void setTotalOpportunityCount(BigDecimal totalOpportunityCount) {
        this.totalOpportunityCount = totalOpportunityCount;
    }

    public BigDecimal getTotalReceivingQty() {
        return totalReceivingQty;
    }

    public void setTotalReceivingQty(BigDecimal totalReceivingQty) {
        this.totalReceivingQty = totalReceivingQty;
    }

    public BigDecimal getTotalDefectQty() {
        return totalDefectQty;
    }

    public void setTotalDefectQty(BigDecimal totalDefectQty) {
        this.totalDefectQty = totalDefectQty;
    }

    public BigDecimal getYieldPercent() {
        return yieldPercent;
    }

    public void setYieldPercent(BigDecimal yieldPercent) {
        this.yieldPercent = yieldPercent;
    }

    public BigDecimal getDpmo() {
        return dpmo;
    }

    public void setDpmo(BigDecimal dpmo) {
        this.dpmo = dpmo;
    }

    public BigDecimal getQuality1Month() {
        return quality1Month;
    }

    public void setQuality1Month(BigDecimal quality1Month) {
        this.quality1Month = quality1Month;
    }

    public BigDecimal getQuality3Month() {
        return quality3Month;
    }

    public void setQuality3Month(BigDecimal quality3Month) {
        this.quality3Month = quality3Month;
    }

    public BigDecimal getQuality6Month() {
        return quality6Month;
    }

    public void setQuality6Month(BigDecimal quality6Month) {
        this.quality6Month = quality6Month;
    }

    public BigDecimal getQuality12Month() {
        return quality12Month;
    }

    public void setQuality12Month(BigDecimal quality12Month) {
        this.quality12Month = quality12Month;
    }

    public BigDecimal getDelivery1Month() {
        return delivery1Month;
    }

    public void setDelivery1Month(BigDecimal delivery1Month) {
        this.delivery1Month = delivery1Month;
    }

    public BigDecimal getDelivery3Month() {
        return delivery3Month;
    }

    public void setDelivery3Month(BigDecimal delivery3Month) {
        this.delivery3Month = delivery3Month;
    }

    public BigDecimal getDelivery6Month() {
        return delivery6Month;
    }

    public void setDelivery6Month(BigDecimal delivery6Month) {
        this.delivery6Month = delivery6Month;
    }

    public BigDecimal getDelivery12Month() {
        return delivery12Month;
    }

    public void setDelivery12Month(BigDecimal delivery12Month) {
        this.delivery12Month = delivery12Month;
    }

    public BigDecimal getOverall1Month() {
        return overall1Month;
    }

    public void setOverall1Month(BigDecimal overall1Month) {
        this.overall1Month = overall1Month;
    }

    public BigDecimal getOverall3Month() {
        return overall3Month;
    }

    public void setOverall3Month(BigDecimal overall3Month) {
        this.overall3Month = overall3Month;
    }

    public BigDecimal getOverall6Month() {
        return overall6Month;
    }

    public void setOverall6Month(BigDecimal overall6Month) {
        this.overall6Month = overall6Month;
    }

    public BigDecimal getOverall12Month() {
        return overall12Month;
    }

    public void setOverall12Month(BigDecimal overall12Month) {
        this.overall12Month = overall12Month;
    }

    public String getRiActivity() {
        return riActivity;
    }

    public void setRiActivity(String riActivity) {
        this.riActivity = riActivity;
    }

    public String getRiQualityActivity() {
        return riQualityActivity;
    }

    public void setRiQualityActivity(String riQualityActivity) {
        this.riQualityActivity = riQualityActivity;
    }

    public String getPoActivity() {
        return poActivity;
    }

    public void setPoActivity(String poActivity) {
        this.poActivity = poActivity;
    }

    public String getNcActivity() {
        return ncActivity;
    }

    public void setNcActivity(String ncActivity) {
        this.ncActivity = ncActivity;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCommodity() {
        return commodity;
    }

    public void setCommodity(String commodity) {
        this.commodity = commodity;
    }

    public String getLegacyActivity() {
        return legacyActivity;
    }

    public void setLegacyActivity(String legacyActivity) {
        this.legacyActivity = legacyActivity;
    }
}
