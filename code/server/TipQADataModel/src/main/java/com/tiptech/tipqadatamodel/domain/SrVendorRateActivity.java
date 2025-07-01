// LINT_TAG 9D5C240D4D3C392C94270F69B008E0D9A82B0F27BA363BA21C3341A25DE4ABAB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author mob
 */
public class SrVendorRateActivity extends DomainBase {

    private long srVendorRateActivityPk;
    private String ratingType;
    private String VNumber;
    private String siteCode;
    private String partNumber;
    private String commRef;
    private long RYr;
    private long RMnt;
    private String businessUnit;
    private String riActivity;
    private String riQualityActivity;
    private String poActivity;
    private String ncActivity;
    private long rateFk;

    public long getSrVendorRateActivityPk() { return srVendorRateActivityPk; }

    public void setSrVendorRateActivityPk(long srVendorRateActivityPk) { this.srVendorRateActivityPk = srVendorRateActivityPk; }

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

    public long getRateFk() {
        return rateFk;
    }

    public void setRateFk(long rateFk) {
        this.rateFk = rateFk;
    }

}
