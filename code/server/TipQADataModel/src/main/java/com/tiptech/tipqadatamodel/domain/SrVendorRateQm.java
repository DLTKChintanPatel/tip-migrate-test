// LINT_TAG E3FBAEF1BD72ED48BF6582929889BB19FD3319D90DE18524DA6D0A712D4A0577
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


/**
 *
 * @author mob
 */
@Entity
@Table(name = "SR_VENDOR_RATE_QM")
public class SrVendorRateQm extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SR_VENDOR_RATE_QM_PK")
    private long srVendorRateQmPk;
    @Column(name = "RATING_TYPE", nullable = false, length = 1)
    private String ratingType;
    @Column(name = "V_NUMBER", nullable = false, length = 30)
    private String VNumber;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "COMM_REF", length = 81)
    private String commRef;
    @Column(name = "R_YR", nullable = false)
    private long RYr;
    @Column(name = "R_MNT", nullable = false)
    private long RMnt;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "NC_OVERALL")
    private BigDecimal ncOverall;
    @Column(name = "PO_OVERALL")
    private BigDecimal poOverall;
    @Column(name = "QMI_OVERALL")
    private BigDecimal qmiOverall;
    @Column(name = "DPMO")
    private BigDecimal dpmo;
    @Column(name = "YIELD_PERCENT")
    private BigDecimal yieldPercent;
    @Column(name = "DELIVERY_1_MONTH")
    private BigDecimal delivery1Month;
    @Column(name = "DELIVERY_3_MONTH")
    private BigDecimal delivery3Month;
    @Column(name = "DELIVERY_6_MONTH")
    private BigDecimal delivery6Month;
    @Column(name = "DELIVERY_12_MONTH")
    private BigDecimal delivery12Month;
    @Column(name = "RATE_FK", nullable = false)
    private long rateFk;
    @Column(name = "NC_OVERALL_LOTS")
    private BigDecimal ncOverallLots;
    @Column(name = "NC_OVERALL_PIECES")
    private BigDecimal ncOverallPieces;
    @Column(name = "TOTAL_DEFECT_QTY")
    private BigDecimal totalDefectQty;
    @Column(name = "TOTAL_OPPORTUNITY_COUNT")
    private BigDecimal totalOpportunityCount;
    @Column(name = "TOTAL_RECEIVING_QTY")
    private BigDecimal totalReceivingQty;
    @Column(name = "NC_OVERALL_FINAL")
    private BigDecimal ncOverallFinal;
    @Column(name = "PO_QTY_RECEIVED")
    private BigDecimal poQtyReceived;

    @Column(name = "PO_QTY_ORDERED")
    private BigDecimal poQtyOrdered;
    @Column(name = "PO_QTY_OUTSTANDING")
    private BigDecimal poQtyOutstanding;
    @Column(name = "PO_QTY_EARLY")
    private BigDecimal poQtyEarly;
    @Column(name = "PO_QTY_LATE")
    private BigDecimal poQtyLate;
    @Column(name = "PO_PERCENT_OUTSTANDING")
    private BigDecimal poPercentOutstanding;
    @Column(name = "PO_PERCENT_EARLY")
    private BigDecimal poPercentEarly;
    @Column(name = "PO_PERCENT_LATE")
    private BigDecimal poPercentLate;
    @Column(name = "PO_DELIVERY")
    private BigDecimal poDelivery;
    @Column(name = "CA_TASK_PLAN_LATE_ACTION")
    private BigDecimal caTaskPlanLateAction;

    public long getSrVendorRateQmPk() { return srVendorRateQmPk; }

    public void setSrVendorRateQmPk(long srVendorRateQmPk) { this.srVendorRateQmPk = srVendorRateQmPk; }
    public String getRatingType() {
        return ratingType;
    }

    public void setRatingType(String ratingType) {
        this.ratingType = ratingType;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCommRef() {
        return commRef;
    }

    public void setCommRef(String commRef) {
        this.commRef = commRef;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public BigDecimal getNcOverall() {
        return ncOverall;
    }

    public void setNcOverall(BigDecimal ncOverall) {
        this.ncOverall = ncOverall;
    }

    public BigDecimal getPoOverall() {
        return poOverall;
    }

    public void setPoOverall(BigDecimal poOverall) {
        this.poOverall = poOverall;
    }

    public BigDecimal getQmiOverall() {
        return qmiOverall;
    }

    public void setQmiOverall(BigDecimal qmiOverall) {
        this.qmiOverall = qmiOverall;
    }

    public BigDecimal getDpmo() {
        return dpmo;
    }

    public void setDpmo(BigDecimal dpmo) {
        this.dpmo = dpmo;
    }


    public BigDecimal getYieldPercent() {
        return yieldPercent;
    }

    public void setYieldPercent(BigDecimal yieldPercent) {
        this.yieldPercent = yieldPercent;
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

    public long getRateFk() {
        return rateFk;
    }

    public void setRateFk(long rateFk) {
        this.rateFk = rateFk;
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

    public BigDecimal getTotalDefectQty() {
        return totalDefectQty;
    }

    public void setTotalDefectQty(BigDecimal totalDefectQty) {
        this.totalDefectQty = totalDefectQty;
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

    public BigDecimal getNcOverallFinal() {
        return ncOverallFinal;
    }

    public void setNcOverallFinal(BigDecimal ncOverallFinal) {
        this.ncOverallFinal = ncOverallFinal;
    }

    public BigDecimal getPoQtyReceived() {
        return poQtyReceived;
    }

    public void setPoQtyReceived(BigDecimal poQtyReceived) {
        this.poQtyReceived = poQtyReceived;
    }

    public BigDecimal getPoQtyOrdered() {
        return poQtyOrdered;
    }

    public void setPoQtyOrdered(BigDecimal poQtyOrdered) {
        this.poQtyOrdered = poQtyOrdered;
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

    public BigDecimal getCaTaskPlanLateAction() {
        return caTaskPlanLateAction;
    }

    public void setCaTaskPlanLateAction(BigDecimal caTaskPlanLateAction) {
        this.caTaskPlanLateAction = caTaskPlanLateAction;
    }

}