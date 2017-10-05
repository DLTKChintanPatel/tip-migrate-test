package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Rich Werning
 */

public class SupplierRatingDTO extends BaseDTO {
    private String VNumber;
    private String siteCode;
    private String businessUnit;
    private long RYr;
    private long RMnt;
    private String activity;
    private BigDecimal riDelivery;
    private BigDecimal riQuality;
    //quality
    private BigDecimal QOverall;
    private BigDecimal q3Month;
    private BigDecimal q6Month;
    private BigDecimal q12Month;
    //overall
    private BigDecimal overall;
    private BigDecimal o3Month;
    private BigDecimal o6Month;
    private BigDecimal o12Month;
    //delivery
    private BigDecimal delivery1Month;
    private BigDecimal delivery3Month;
    private BigDecimal delivery6Month;
    private BigDecimal delivery12Month;
    //activity
    private String riActivity;
    private String poActivity;
    private String ncActivity;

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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public BigDecimal getQ6Month() {
        return q6Month;
    }

    public void setQ6Month(BigDecimal q6Month) {
        this.q6Month = q6Month;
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

    public BigDecimal getO6Month() {
        return o6Month;
    }

    public void setO6Month(BigDecimal o6Month) {
        this.o6Month = o6Month;
    }

    public BigDecimal getO12Month() {
        return o12Month;
    }

    public void setO12Month(BigDecimal o12Month) {
        this.o12Month = o12Month;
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

    public String getRiActivity() {
        return riActivity;
    }

    public void setRiActivity(String riActivity) {
        this.riActivity = riActivity;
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
    
}
