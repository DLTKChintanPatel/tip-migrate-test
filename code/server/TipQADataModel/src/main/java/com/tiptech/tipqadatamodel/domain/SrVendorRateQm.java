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
public class SrVendorRateQm implements java.io.Serializable {
    private String ratingType;
    private String VNumber;
    private String siteCode;
    private String partNumber;
    private String commRef;
    private long RYr;
    private long RMnt;
    private String businessUnit;
    private BigDecimal ncOverall;
    private BigDecimal poOverall;
    private BigDecimal qmiOverall;
    private BigDecimal dpmoOverall;
    private BigDecimal dpmoPercent;
    private BigDecimal delivery1Month;
    private BigDecimal delivery3Month;
    private BigDecimal delivery6Month;
    private BigDecimal delivery12Month;
    private long rateFk;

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

    public BigDecimal getDpmoOverall() {
        return dpmoOverall;
    }

    public void setDpmoOverall(BigDecimal dpmoOverall) {
        this.dpmoOverall = dpmoOverall;
    }


    public BigDecimal getDpmoPercent() {
        return dpmoPercent;
    }

    public void setDpmoPercent(BigDecimal dpmoPercent) {
        this.dpmoPercent = dpmoPercent;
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



}
