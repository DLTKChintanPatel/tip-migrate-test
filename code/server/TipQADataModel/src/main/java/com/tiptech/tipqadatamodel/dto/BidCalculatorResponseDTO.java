/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.BidCalculatorRating;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import java.math.BigDecimal;
import java.util.List;

public class BidCalculatorResponseDTO extends BaseDTO {
    private String supplierId;
    private String supplierName;
    private List<BidCalculatorRating> siteRating;
    private List<GVendorSites> siteList;
    private String ratingType;
    private BigDecimal certCreditAmount;
    private Long certCreditPercent;

    public List<GVendorSites> getSiteList() {
        return siteList;
    }

    public void setSiteList(List<GVendorSites> siteList) {
        this.siteList = siteList;
    }

    public String getSupplierId() {
        return supplierId;
    }

    public void setSupplierId(String supplierId) {
        this.supplierId = supplierId;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getRatingType() {
        return ratingType;
    }

    public void setRatingType(String ratingType) {
        this.ratingType = ratingType;
    }

    public BigDecimal getCertCreditAmount() {
        return certCreditAmount;
    }

    public void setCertCreditAmount(BigDecimal certCreditAmount) {
        this.certCreditAmount = certCreditAmount;
    }

    public Long getCertCreditPercent() {
        return certCreditPercent;
    }

    public void setCertCreditPercent(Long certCreditPercent) {
        this.certCreditPercent = certCreditPercent;
    }

    public List<BidCalculatorRating> getSiteRating() {
        return siteRating;
    }

    public void setSiteRating(List<BidCalculatorRating> siteRating) {
        this.siteRating = siteRating;
    }
    
}