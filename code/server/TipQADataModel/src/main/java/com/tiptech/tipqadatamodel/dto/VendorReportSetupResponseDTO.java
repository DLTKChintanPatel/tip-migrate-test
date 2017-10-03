package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GVendorReportSetup;
import java.math.BigDecimal;

public class VendorReportSetupResponseDTO {

    private long GVendorReportSetupPk;
    private String supplier;
    private String siteCode;
    private String businessUnit;
    private String RStatus;
    private String VQualFirst;
    private String VQualLast;
    private String VQualEmail;
    private BigDecimal dlvrPrfmTrgt;
    private BigDecimal qltyPrfmTrgt;
    private String letterGroup;
    private String destByPrinter;
    private String destByEmail;
    private String destByFax;
    private String useAlertRating;
    private String ratingAlertUser;
    private BigDecimal alertRatingPercnt;
    private String alertUseRate;
    private String message;

    public VendorReportSetupResponseDTO() {
    }

    public VendorReportSetupResponseDTO(GVendorReportSetup gVendorReportSetup ) {
        this.setGVendorReportSetupPk(gVendorReportSetup.getGVendorReportSetupPk());
        this.setSupplier(gVendorReportSetup.getSupplier());
        this.setSiteCode(gVendorReportSetup.getSiteCode());
        this.setBusinessUnit(gVendorReportSetup.getBusinessUnit());
        this.setRStatus(gVendorReportSetup.getRStatus());
        this.setVQualFirst(gVendorReportSetup.getVQualFirst());
        this.setVQualLast(gVendorReportSetup.getVQualLast());
        this.setVQualEmail(gVendorReportSetup.getVQualEmail());
        this.setDlvrPrfmTrgt(gVendorReportSetup.getDlvrPrfmTrgt());
        this.setQltyPrfmTrgt(gVendorReportSetup.getQltyPrfmTrgt());   
        this.setLetterGroup(gVendorReportSetup.getLetterGroup());
        this.setDestByPrinter(gVendorReportSetup.getDestByPrinter());
        this.setDestByEmail(gVendorReportSetup.getDestByEmail());
        this.setDestByFax(gVendorReportSetup.getDestByFax());
        this.setUseAlertRating(gVendorReportSetup.getUseAlertRating());
        this.setRatingAlertUser(gVendorReportSetup.getRatingAlertUser());
        this.setAlertRatingPercnt(gVendorReportSetup.getAlertRatingPercnt());
        this.setAlertUseRate(gVendorReportSetup.getAlertUseRate());
    }
    
    public long getGVendorReportSetupPk() {
        return this.GVendorReportSetupPk;
    }
    
    public void setGVendorReportSetupPk(long GVendorReportSetupPk) {
        this.GVendorReportSetupPk = GVendorReportSetupPk;
    }
    public String getSupplier() {
        return this.supplier;
    }
    
    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }
    public String getSiteCode() {
        return this.siteCode;
    }
    
    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getRStatus() {
        return this.RStatus;
    }
    
    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    public String getVQualFirst() {
        return this.VQualFirst;
    }
    
    public void setVQualFirst(String VQualFirst) {
        this.VQualFirst = VQualFirst;
    }
    public String getVQualLast() {
        return this.VQualLast;
    }
    
    public void setVQualLast(String VQualLast) {
        this.VQualLast = VQualLast;
    }
    public String getVQualEmail() {
        return this.VQualEmail;
    }
    
    public void setVQualEmail(String VQualEmail) {
        this.VQualEmail = VQualEmail;
    }
    public BigDecimal getDlvrPrfmTrgt() {
        return this.dlvrPrfmTrgt;
    }
    
    public void setDlvrPrfmTrgt(BigDecimal dlvrPrfmTrgt) {
        this.dlvrPrfmTrgt = dlvrPrfmTrgt;
    }
    public BigDecimal getQltyPrfmTrgt() {
        return this.qltyPrfmTrgt;
    }
    
    public void setQltyPrfmTrgt(BigDecimal qltyPrfmTrgt) {
        this.qltyPrfmTrgt = qltyPrfmTrgt;
    }
    public String getLetterGroup() {
        return this.letterGroup;
    }
    
    public void setLetterGroup(String letterGroup) {
        this.letterGroup = letterGroup;
    }
    public String getDestByPrinter() {
        return this.destByPrinter;
    }
    
    public void setDestByPrinter(String destByPrinter) {
        this.destByPrinter = destByPrinter;
    }
    public String getDestByEmail() {
        return this.destByEmail;
    }
    
    public void setDestByEmail(String destByEmail) {
        this.destByEmail = destByEmail;
    }
    public String getDestByFax() {
        return this.destByFax;
    }
    
    public void setDestByFax(String destByFax) {
        this.destByFax = destByFax;
    }
    public String getUseAlertRating() {
        return this.useAlertRating;
    }
    
    public void setUseAlertRating(String useAlertRating) {
        this.useAlertRating = useAlertRating;
    }
    public String getRatingAlertUser() {
        return this.ratingAlertUser;
    }
    
    public void setRatingAlertUser(String ratingAlertUser) {
        this.ratingAlertUser = ratingAlertUser;
    }
    public BigDecimal getAlertRatingPercnt() {
        return this.alertRatingPercnt;
    }
    
    public void setAlertRatingPercnt(BigDecimal alertRatingPercnt) {
        this.alertRatingPercnt = alertRatingPercnt;
    }
    public String getAlertUseRate() {
        return this.alertUseRate;
    }
    
    public void setAlertUseRate(String alertUseRate) {
        this.alertUseRate = alertUseRate;
    }
    public String getMessage() {
        return this.message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
}