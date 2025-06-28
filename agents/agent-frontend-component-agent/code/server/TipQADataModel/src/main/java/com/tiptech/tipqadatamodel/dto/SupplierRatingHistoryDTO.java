package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 * @author Rich Werning  2017-10-05
 */

public class SupplierRatingHistoryDTO extends BaseDTO {
    private String VNumber;
    private String siteCode;
    private String businessUnit;
    private long RYr;
    private long RMnt;
    private String riActivity;
    private String riQualityActivity;
    private String poActivity;
    private String ncActivity;
    private BigDecimal riDelivery;
    private BigDecimal riQuality;
    private BigDecimal q1Month;
    private BigDecimal q3Month;
    private BigDecimal q6Month;
    private BigDecimal q12Month;
    private BigDecimal o1Month;
    private BigDecimal o3Month;
    private BigDecimal o6Month;
    private BigDecimal o12Month;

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

    public BigDecimal getQ1Month() {
        return q1Month;
    }

    public void setQ1Month(BigDecimal q1Month) {
        this.q1Month = q1Month;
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

    public BigDecimal getO1Month() {
        return o1Month;
    }

    public void setO1Month(BigDecimal o1Month) {
        this.o1Month = o1Month;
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

    public String getRiActivity() {
        return riActivity;
    }

    public void setRiActivity(String riActivity) {
        this.riActivity = riActivity;
    }

    public String getVNumber() {
        return VNumber;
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

    
    public String getRiQualityActivity() {
        return riQualityActivity;
    }

    public void setRiQualityActivity(String riQualityActivity) {
        this.riQualityActivity = riQualityActivity;
    }

}
