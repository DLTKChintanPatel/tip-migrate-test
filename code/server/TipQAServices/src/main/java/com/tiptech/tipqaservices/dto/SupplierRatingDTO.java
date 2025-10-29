// LINT_TAG F6DDFD0346565BF6B933D56175C00D876AE2AE2681135829BAFE8BE1FB8BEC9E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.math.BigDecimal;

/**
 *
 * @author Rich Werning
 */

public class SupplierRatingDTO extends BaseDTO {
    private String businessUnit;
    private String supplier;
    private String siteCode;
    private long ratingMonth;
    private long ratingYear;
    private String monthYear; //If ratingMonth = 1 and ratingYear = 2016 then monthYear = Jan-2016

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
    /*Calculated RI Delivery fields */
    private BigDecimal qtyPercentEarly;
    private BigDecimal qtyPercentLate;
    private BigDecimal qtyPercentOnTime;
    private BigDecimal lotPercentEarly;
    private BigDecimal lotPercentLate;
    private BigDecimal lotPercentOnTime;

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

    public SupplierRatingDTO() {
    }

    public SupplierRatingDTO(String monthYear, BigDecimal piecesPercentAccept, BigDecimal qtyPercentOnTime, BigDecimal quality1Month, BigDecimal quality3Month, BigDecimal quality6Month, BigDecimal quality12Month, BigDecimal delivery1Month, BigDecimal delivery3Month, BigDecimal delivery6Month, BigDecimal delivery12Month) {
        this.monthYear = monthYear;
        this.piecesPercentAccept = piecesPercentAccept;
        this.qtyPercentOnTime = qtyPercentOnTime;
        this.quality1Month = quality1Month;
        this.quality3Month = quality3Month;
        this.quality6Month = quality6Month;
        this.quality12Month = quality12Month;
        this.delivery1Month = delivery1Month;
        this.delivery3Month = delivery3Month;
        this.delivery6Month = delivery6Month;
        this.delivery12Month = delivery12Month;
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

    public BigDecimal getQtyPercentEarly() {
        return qtyPercentEarly;
    }

    public void setQtyPercentEarly(BigDecimal qtyPercentEarly) {
        this.qtyPercentEarly = qtyPercentEarly;
    }

    public BigDecimal getQtyPercentLate() {
        return qtyPercentLate;
    }

    public void setQtyPercentLate(BigDecimal qtyPercentLate) {
        this.qtyPercentLate = qtyPercentLate;
    }

    public BigDecimal getQtyPercentOnTime() {
        return qtyPercentOnTime;
    }

    public void setQtyPercentOnTime(BigDecimal qtyPercentOnTime) {
        this.qtyPercentOnTime = qtyPercentOnTime;
    }

    public BigDecimal getLotPercentEarly() {
        return lotPercentEarly;
    }

    public void setLotPercentEarly(BigDecimal lotPercentEarly) {
        this.lotPercentEarly = lotPercentEarly;
    }

    public BigDecimal getLotPercentLate() {
        return lotPercentLate;
    }

    public void setLotPercentLate(BigDecimal lotPercentLate) {
        this.lotPercentLate = lotPercentLate;
    }

    public BigDecimal getLotPercentOnTime() {
        return lotPercentOnTime;
    }

    public void setLotPercentOnTime(BigDecimal lotPercentOnTime) {
        this.lotPercentOnTime = lotPercentOnTime;
    }

    public String getMonthYear() {
        return ratingMonth +"/"+ ratingYear;
    }

    public void setMonthYear(String monthYear) {
        this.monthYear = monthYear;
    }

    @Override
    public String toString() {
        return "SupplierRatingDTO{" + "businessUnit=" + businessUnit + ", supplier=" + supplier + ", siteCode=" + siteCode + ", ratingMonth=" + ratingMonth + ", ratingYear=" + ratingYear + ", monthYear=" + monthYear + ", piecesAccept=" + piecesAccept + ", piecesReject=" + piecesReject + ", piecesPercentAccept=" + piecesPercentAccept + ", lotAccept=" + lotAccept + ", lotReject=" + lotReject + ", lotPercentAccept=" + lotPercentAccept + ", riQuality=" + riQuality + ", piecesTotal=" + piecesTotal + ", piecesEarly=" + piecesEarly + ", piecesLate=" + piecesLate + ", lotTotal=" + lotTotal + ", lotEarly=" + lotEarly + ", lotLate=" + lotLate + ", percentEarly=" + percentEarly + ", percentLate=" + percentLate + ", riDelivery=" + riDelivery + ", qtyPercentEarly=" + qtyPercentEarly + ", qtyPercentLate=" + qtyPercentLate + ", qtyPercentOnTime=" + qtyPercentOnTime + ", lotPercentEarly=" + lotPercentEarly + ", lotPercentLate=" + lotPercentLate + ", lotPercentOnTime=" + lotPercentOnTime + ", poQtyOrdered=" + poQtyOrdered + ", poQtyReceived=" + poQtyReceived + ", poQtyOutstanding=" + poQtyOutstanding + ", poQtyEarly=" + poQtyEarly + ", poQtyLate=" + poQtyLate + ", poPercentOutstanding=" + poPercentOutstanding + ", poPercentEarly=" + poPercentEarly + ", poPercentLate=" + poPercentLate + ", poDelivery=" + poDelivery + ", ncOverallPieces=" + ncOverallPieces + ", ncOverallLots=" + ncOverallLots + ", ncOverall=" + ncOverall + ", ncOverallFinal=" + ncOverallFinal + ", caLateAction=" + caLateAction + ", caTaskPlanLateAction=" + caTaskPlanLateAction + ", caLateResponse=" + caLateResponse + ", caTotal=" + caTotal + ", caPenalty=" + caPenalty + ", caRate=" + caRate + ", qmiOverall=" + qmiOverall + ", totalOpportunityCount=" + totalOpportunityCount + ", totalReceivingQty=" + totalReceivingQty + ", totalDefectQty=" + totalDefectQty + ", yieldPercent=" + yieldPercent + ", dpmo=" + dpmo + ", quality1Month=" + quality1Month + ", quality3Month=" + quality3Month + ", quality6Month=" + quality6Month + ", quality12Month=" + quality12Month + ", delivery1Month=" + delivery1Month + ", delivery3Month=" + delivery3Month + ", delivery6Month=" + delivery6Month + ", delivery12Month=" + delivery12Month + ", overall1Month=" + overall1Month + ", overall3Month=" + overall3Month + ", overall6Month=" + overall6Month + ", overall12Month=" + overall12Month + ", riActivity=" + riActivity + ", poActivity=" + poActivity + ", ncActivity=" + ncActivity + ", riQualityActivity=" + riQualityActivity + '}';
    }

}
