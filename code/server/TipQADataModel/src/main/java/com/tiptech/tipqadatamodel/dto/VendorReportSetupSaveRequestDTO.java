package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author jmc
 */
public class VendorReportSetupSaveRequestDTO {

    private String isSmCreating;
    private String isSmUpdating;
    private String isCommentsRevised;
    private String comments;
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

    public VendorReportSetupSaveRequestDTO() {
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

  public String getIsCommentsRevised() {
        return this.isCommentsRevised;
    }

    public void setIsCommentsRevised(String isCommentsRevised) {
        this.isCommentsRevised = isCommentsRevised;
    }

    public String getIsSmCreating() {
        return this.isSmCreating;
    }

    public void setIsSmCreating(String isSmCreating) {
        this.isSmCreating = isSmCreating;
    }

    public String getIsSmUpdating() {
        return isSmUpdating;
    }

    public void setIsSmUpdating(String isSmUpdating) {
        this.isSmUpdating = isSmUpdating;
    }

    public String getComments() {
        return this.comments;
    }
    
    public void setComments(String comments) {
        this.comments = comments;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if ("T".equalsIgnoreCase(this.getIsSmUpdating()) && this.getBusinessUnit() == null || this.getSupplier() == null) {
            String message = "Vendor Report Setup Update request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSupplier : " + getSupplier();
            throw new IllegalArgumentException(message);
        } else if ("T".equalsIgnoreCase(this.getIsSmCreating()) && this.getBusinessUnit() == null || this.getSupplier() == null) {
            String message = "Vendor Report Setup Create request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSupplier : " + getSupplier();
            throw new IllegalArgumentException(message);
        } else if ("F".equalsIgnoreCase(this.getIsSmCreating()) && "F".equalsIgnoreCase(this.getIsSmUpdating()) || 
                this.getIsSmCreating() == null && this.getIsSmUpdating() == null) {
            String message = "Vendor Report Setup/Save request expects a value for the following : \nReceived the values :\nIsSmUpdating : " + getIsSmUpdating()
                    + ":\nIsSmCreating : " + getIsSmCreating();
            throw new IllegalArgumentException(message);
        }
        result = true;
        
        return result;
    }
    
}