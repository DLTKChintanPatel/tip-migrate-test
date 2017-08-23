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
public class SrVendorRateExtn implements java.io.Serializable {
    private long srVendorRateExtnPk;
    private long srVendorRatePk;
    private String riActivity;
    private String poActivity;
    private String ncActivity;
    private BigDecimal ncOverall;
    private BigDecimal poOverall;
    private BigDecimal qmiOverall;
    private BigDecimal dpmoOverall;
    private BigDecimal delivery1Month;
    private BigDecimal delivery3Month;
    private BigDecimal delivery6Month;
    private BigDecimal delivery12Month;

    public SrVendorRateExtn() {
    }

    public SrVendorRateExtn(long srVendorRateExtnPk, long srVendorRatePk, String riActivity, String poActivity, String ncActivity, BigDecimal ncQty, BigDecimal ncQtyPcs, BigDecimal ncOverall, BigDecimal poOverall, BigDecimal qmiOverall, BigDecimal dpmoOverall, BigDecimal delivery1Month, BigDecimal delivery3Month, BigDecimal delivery6Month, BigDecimal delivery12Month) {
        this.srVendorRateExtnPk = srVendorRateExtnPk;
        this.srVendorRatePk = srVendorRatePk;
        this.riActivity = riActivity;
        this.poActivity = poActivity;
        this.ncActivity = ncActivity;
        this.ncOverall = ncOverall;
        this.poOverall = poOverall;
        this.qmiOverall = qmiOverall;
        this.dpmoOverall = dpmoOverall;
        this.delivery1Month = delivery1Month;
        this.delivery3Month = delivery3Month;
        this.delivery6Month = delivery6Month;
        this.delivery12Month = delivery12Month;
    }

    public long getSrVendorRateExtnPk() {
        return srVendorRateExtnPk;
    }

    public void setSrVendorRateExtnPk(long srVendorRateExtnPk) {
        this.srVendorRateExtnPk = srVendorRateExtnPk;
    }

    public long getSrVendorRatePk() {
        return srVendorRatePk;
    }

    public void setSrVendorRatePk(long srVendorRatePk) {
        this.srVendorRatePk = srVendorRatePk;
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
    
}
