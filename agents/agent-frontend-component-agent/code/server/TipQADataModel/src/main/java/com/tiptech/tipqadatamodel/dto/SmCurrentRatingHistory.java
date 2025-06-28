// LINT_TAG 189468D13923A8838024367BFAC3C83E9FCE388253F2CF4D193A0BD5825F7787
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class SmCurrentRatingHistory implements SupplierHistoryResponseInt {
    private long srVendorRateHistPk;
    private long supplierRevision;
    private long srVendorRatePk;
    private String businessUnit;
    private String supplier;
    private String siteCode;
    private long ratingMonth;
    private long ratingYear;
    private String RStatus;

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
    /* GVendor */
    private BigDecimal VPercentGoal;
    private BigDecimal VNumberGoal;

    public long getSrVendorRateHistPk() {
        return srVendorRateHistPk;
    }

    public void setSrVendorRateHistPk(long srVendorRateHistPk) {
        this.srVendorRateHistPk = srVendorRateHistPk;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public long getSrVendorRatePk() {
        return srVendorRatePk;
    }

    public void setSrVendorRatePk(long srVendorRatePk) {
        this.srVendorRatePk = srVendorRatePk;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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

    public BigDecimal getVPercentGoal() {
        return VPercentGoal;
    }

    public void setVPercentGoal(BigDecimal VPercentGoal) {
        this.VPercentGoal = VPercentGoal;
    }

    public BigDecimal getVNumberGoal() {
        return VNumberGoal;
    }

    public void setVNumberGoal(BigDecimal VNumberGoal) {
        this.VNumberGoal = VNumberGoal;
    }

    @Override
    public long getSupplierRevision() {
        return supplierRevision;
    }

    @Override
    public String getMainRecordIdentity() {
        return String.valueOf(srVendorRatePk);
    }

    @Override
    public long getMtsnForHistory() {
        return 0;
    }

    @Override
    public long getAttachmentGrpForHistory() {
        return 0;
    }
}
