/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import static java.util.Objects.isNull;

/**
 *
 * @author mwi
 */
public class BidCalculatorRatingFactors {
    private String siteCode;
    private BigDecimal q3Month;
    private BigDecimal q6Month;
    private BigDecimal q12Month;
    private BigDecimal o3Month;
    private BigDecimal o6Month;
    private BigDecimal o12Month;
    private BigDecimal d3Month;
    private BigDecimal d6Month;
    private BigDecimal d12Month;
    private long rYr;
    private long rMnt;
    
    public BidCalculatorRatingFactors(Object[] queryResult) {
        this.siteCode = (String)queryResult[0];
        this.q3Month = (BigDecimal)queryResult[1];
        this.q6Month = (BigDecimal)queryResult[2];
        this.q12Month = (BigDecimal)queryResult[3];
        this.o3Month = (BigDecimal)queryResult[4];
        this.o6Month = (BigDecimal)queryResult[5];
        this.o12Month = (BigDecimal)queryResult[6];
        this.d3Month = (BigDecimal)queryResult[7];
        this.d6Month = (BigDecimal)queryResult[8];
        this.d12Month = (BigDecimal)queryResult[9];
        if (!isNull(queryResult[10])) {
            long rYear = ((BigDecimal)queryResult[10]).longValue();
            this.rYr = rYear;
        }
        if (!isNull(queryResult[11])) {
            long rMonth = ((BigDecimal)queryResult[11]).longValue();
            this.rMnt = rMonth;
        }
    }
    
    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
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

    public BigDecimal getD3Month() {
        return d3Month;
    }

    public void setD3Month(BigDecimal d3Month) {
        this.d3Month = d3Month;
    }

    public BigDecimal getD6Month() {
        return d6Month;
    }

    public void setD6Month(BigDecimal d6Month) {
        this.d6Month = d6Month;
    }

    public BigDecimal getD12Month() {
        return d12Month;
    }

    public void setD12Month(BigDecimal d12Month) {
        this.d12Month = d12Month;
    }

    public long getrYr() {
        return rYr;
    }

    public void setrYr(long rYr) {
        this.rYr = rYr;
    }

    public long getrMnt() {
        return rMnt;
    }

    public void setrMnt(long rMnt) {
        this.rMnt = rMnt;
    }
        
}
