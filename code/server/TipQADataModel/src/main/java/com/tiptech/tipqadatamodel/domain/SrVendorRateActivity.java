// LINT_TAG 9D5C240D4D3C392C94270F69B008E0D9A82B0F27BA363BA21C3341A25DE4ABAB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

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
@Table(name = "SR_VENDOR_RATE_ACTIVITY")
public class SrVendorRateActivity extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SR_VENDOR_RATE_ACTIVITY_PK")
    private long srVendorRateActivityPk;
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
    @Column(name = "RI_ACTIVITY", length = 1)
    private String riActivity;
    @Column(name = "RI_QUALITY_ACTIVITY", length = 1)
    private String riQualityActivity;
    @Column(name = "PO_ACTIVITY", length = 1)
    private String poActivity;
    @Column(name = "NC_ACTIVITY", length = 1)
    private String ncActivity;
    @Column(name = "RATE_FK", nullable = false)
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