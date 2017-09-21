/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author jmc
 */
public class SmCreateOrUpdateRequestDTO {

    private String loginId;
    private String isSmCreating;
    private String isSmUpdating;
    private String isCommentsRevised;
    
    String supplier;
    String supplierName;
    String supplierStatus;
    String MRP_Status;
    String parentSupplierID;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    Date lastReceipt;
    BigDecimal PoYearToDate;
    BigDecimal previousYearPOTotal;
    String SrCategory;
    String subtierType;
    String appliesToFRACAS;
    String supplierLimitedToToolManufacturing;
    String supplierType;
    String businessUnit;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    Date dateSupplierLastLoggedIn;
    BigDecimal paymentYearToDate;
    Long supplierMtsn;
    boolean isSupplierViewOnly;
    String comments;
    
    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getMRP_Status() {
        return MRP_Status;
    }

    public void setMRP_Status(String MRP_Status) {
        this.MRP_Status = MRP_Status;
    }

    public String getParentSupplierID() {
        return parentSupplierID;
    }

    public void setParentSupplierID(String parentSupplierID) {
        this.parentSupplierID = parentSupplierID;
    }

    public Date getLastReceipt() {
        return lastReceipt;
    }

    public void setLastReceipt(Date lastReceipt) {
        this.lastReceipt = lastReceipt;
    }

    
    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public BigDecimal getPoYearToDate() {
        return PoYearToDate;
    }

    public void setPoYearToDate(BigDecimal PoYearToDate) {
        this.PoYearToDate = PoYearToDate;
    }

    public BigDecimal getPreviousYearPOTotal() {
        return previousYearPOTotal;
    }

    public void setPreviousYearPOTotal(BigDecimal previousYearPOTotal) {
        this.previousYearPOTotal = previousYearPOTotal;
    }

    public String getAppliesToFRACAS() {
        return appliesToFRACAS;
    }

    public void setAppliesToFRACAS(String appliesToFRACAS) {
        this.appliesToFRACAS = appliesToFRACAS;
    }

    public String getSupplierLimitedToToolManufacturing() {
        return supplierLimitedToToolManufacturing;
    }

    public void setSupplierLimitedToToolManufacturing(String supplierLimitedToToolManufacturing) {
        this.supplierLimitedToToolManufacturing = supplierLimitedToToolManufacturing;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSrCategory() {
        return SrCategory;
    }

    public void setSrCategory(String SrCategory) {
        this.SrCategory = SrCategory;
    }
 
    public String getSubtierType() {
        return subtierType;
    }

    public void setSubtierType(String SubtierType) {
        this.subtierType = SubtierType;
    }
    
    public Date getDateSupplierLastLoggedIn() {
        return dateSupplierLastLoggedIn;
    }

    public void setDateSupplierLastLoggedIn(Date dateSupplierLastLoggedIn) {
        this.dateSupplierLastLoggedIn = dateSupplierLastLoggedIn;
    }

    public BigDecimal getPaymentYearToDate() {
        return paymentYearToDate;
    }

    public void setPaymentYearToDate(BigDecimal paymentYearToDate) {
        this.paymentYearToDate = paymentYearToDate;
    }

    public Long getSupplierMtsn() {
        return supplierMtsn;
    }

    public void setSupplierMtsn(Long supplierMtsn) {
        this.supplierMtsn = supplierMtsn;
    }
    
  public boolean getIsSupplierViewOnly() {
        return isSupplierViewOnly;
    }

    public void setIsSupplierViewOnly(boolean isSupplierViewOnly) {
        this.isSupplierViewOnly = isSupplierViewOnly;
    }

  public String getIsCommentsRevised() {
        return isCommentsRevised;
    }

    public void setIsCommentsRevised(String isCommentsRevised) {
        this.isCommentsRevised = isCommentsRevised;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getIsSmCreating() {
        return isSmCreating;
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


    
}
