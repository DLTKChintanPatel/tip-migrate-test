package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.BidCalculatorRating;

import java.util.List;

public class BidCalculatorDTO {
    private String supplierId;
    private String siteCode;
    private String supplierName;
    private boolean certified;
    private String ratingType;
    private Long rating;
    private Long costFactor;
    private Long bidPrice;
    private Long relativeCost;
    private Long adjustedCost;
    private String partNumber;

    private Long certCreditPercent;

    private Long certCreditAmount;

    private List<BidCalculatorRating> siteRating;



    public String getSupplierId() {
        return supplierId;
    }

    public void setSupplierId(String supplierId) {
        this.supplierId = supplierId;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public boolean isCertified() {
        return certified;
    }

    public void setCertified(boolean certified) {
        this.certified = certified;
    }

    public String getRatingType() {
        return ratingType;
    }

    public void setRatingType(String ratingType) {
        this.ratingType = ratingType;
    }

    public Long getRating() {
        return rating;
    }

    public void setRating(Long rating) {
        this.rating = rating;
    }

    public Long getCostFactor() {
        return costFactor;
    }

    public void setCostFactor(Long costFactor) {
        this.costFactor = costFactor;
    }

    public Long getBidPrice() {
        return bidPrice;
    }

    public void setBidPrice(Long bidPrice) {
        this.bidPrice = bidPrice;
    }

    public Long getRelativeCost() {
        return relativeCost;
    }

    public void setRelativeCost(Long relativeCost) {
        this.relativeCost = relativeCost;
    }

    public Long getAdjustedCost() {
        return adjustedCost;
    }

    public void setAdjustedCost(Long adjustedCost) {
        this.adjustedCost = adjustedCost;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public List<BidCalculatorRating> getSiteRating() {
        return siteRating;
    }

    public void setSiteRating(List<BidCalculatorRating> siteRating) {
        this.siteRating = siteRating;
    }

    public Long getCertCreditPercent() {
        return certCreditPercent;
    }

    public void setCertCreditPercent(Long certCreditPercent) {
        this.certCreditPercent = certCreditPercent;
    }

    public Long getCertCreditAmount() {
        return certCreditAmount;
    }

    public void setCertCreditAmount(Long certCreditAmount) {
        this.certCreditAmount = certCreditAmount;
    }
}
