// LINT_TAG 19FBF2CB0CE79DEE496492062A7B8FF7DD348495B24E1D497A015E70522F12B9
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
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author rs
 */
public class SupplierListResultDTO {
    
    String supplier;
    String supplierName;
    String supplierStatus;
    String MRP_Status;
    String parentSupplierID;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    Date lastReceipt;
    String BusinessCode;
    String laborType;
    String qualityRating;
    String deliveryRating;
    String priceRating;
    String otherRating;
    BigDecimal overall1Month;
    BigDecimal overall3Month;
    BigDecimal overall6Month;
    BigDecimal overall12Month;
    BigDecimal quality1Month;
    BigDecimal quality3Month;
    BigDecimal quality6Month;
    BigDecimal quality12Month;
    BigDecimal delivery1Month;
    BigDecimal delivery3Month;
    BigDecimal delivery6Month;
    BigDecimal delivery12Month;
    BigDecimal perGoal;
    BigDecimal numericGoal;
    String supplierType;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    Date dateReceivedOnDock;
    BigDecimal lastMonthRated;
    BigDecimal lastYearRated;
    BigDecimal PoYearToDate;
    BigDecimal previousYearPOTotal;
    String appliesToFRACAS;
    String qualityContact;
    String qualityContactPhone;
    String qualityContactEmail;
    String supplierLimitedToToolManufacturing;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    Date dateLastSurveyed;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    Date dateSurveyDue;
    String surveyType;
    String surveyApprovedClass;
    String surveyRequired;
    String surveyBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    Date dateFollowupDue;
    String ratingLetterContactFirstName;
    String ratingLetterContactLastName;
    String printGroup;
    String businessUnit;
    String SrCategory;
    String subtierType;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    Date dateSupplierLastLoggedIn;
    BigDecimal paymentYearToDate;
    Long supplierMtsn;
    boolean isSupplierViewOnly;
    String siteCode;
    String rStatus;
    String entidLdDoDaac;
    String entidUnDuns;
    String entidDCageCode;
    String commodityCode;
    private List<CustomDataDTO> additionalFields;
    private String calibrationSupplier;
    private String suppressEscalationEmail;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date hostLastImportDate;
    private String compositeKey;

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

    public String getBusinessCode() {
        return BusinessCode;
    }

    public void setBusinessCode(String BusinessCode) {
        this.BusinessCode = BusinessCode;
    }

    public String getLaborType() {
        return laborType;
    }

    public void setLaborType(String laborType) {
        this.laborType = laborType;
    }

    public String getQualityRating() {
        return qualityRating;
    }

    public void setQualityRating(String qualityRating) {
        this.qualityRating = qualityRating;
    }

    public String getDeliveryRating() {
        return deliveryRating;
    }

    public void setDeliveryRating(String deliveryRating) {
        this.deliveryRating = deliveryRating;
    }

    public String getPriceRating() {
        return priceRating;
    }

    public void setPriceRating(String priceRating) {
        this.priceRating = priceRating;
    }

    public String getOtherRating() {
        return otherRating;
    }

    public void setOtherRating(String otherRating) {
        this.otherRating = otherRating;
    }

    public BigDecimal getOverall1Month() {
        return overall1Month;
    }

    public void setOverall1Month(BigDecimal overall1Month) {
        this.overall1Month = overall1Month;
    }

    public BigDecimal getOverall3Month() {
        return overall3Month;
    }

    public void setOverall3Month(BigDecimal overall3Month) {
        this.overall3Month = overall3Month;
    }

    public BigDecimal getOverall6Month() {
        return overall6Month;
    }

    public void setOverall6Month(BigDecimal overall6Month) {
        this.overall6Month = overall6Month;
    }

    public BigDecimal getOverall12Month() {
        return overall12Month;
    }

    public void setOverall12Month(BigDecimal overall12Month) {
        this.overall12Month = overall12Month;
    }

    public BigDecimal getQuality1Month() {
        return quality1Month;
    }

    public void setQuality1Month(BigDecimal quality1Month) {
        this.quality1Month = quality1Month;
    }

    public BigDecimal getQuality3Month() {
        return quality3Month;
    }

    public void setQuality3Month(BigDecimal quality3Month) {
        this.quality3Month = quality3Month;
    }

    public BigDecimal getQuality6Month() {
        return quality6Month;
    }

    public void setQuality6Month(BigDecimal quality6Month) {
        this.quality6Month = quality6Month;
    }

    public BigDecimal getQuality12Month() {
        return quality12Month;
    }

    public void setQuality12Month(BigDecimal quality12Month) {
        this.quality12Month = quality12Month;
    }

    public BigDecimal getPerGoal() {
        return perGoal;
    }

    public void setPerGoal(BigDecimal perGoal) {
        this.perGoal = perGoal;
    }

    public BigDecimal getNumericGoal() {
        return numericGoal;
    }

    public void setNumericGoal(BigDecimal numericGoal) {
        this.numericGoal = numericGoal;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public Date getDateReceivedOnDock() {
        return dateReceivedOnDock;
    }

    public void setDateReceivedOnDock(Date dateReceivedOnDock) {
        this.dateReceivedOnDock = dateReceivedOnDock;
    }

    public BigDecimal getLastMonthRated() {
        return lastMonthRated;
    }

    public void setLastMonthRated(BigDecimal lastMonthRated) {
        this.lastMonthRated = lastMonthRated;
    }

    public BigDecimal getLastYearRated() {
        return lastYearRated;
    }

    public void setLastYearRated(BigDecimal lastYearRated) {
        this.lastYearRated = lastYearRated;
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

    public String getQualityContact() {
        return qualityContact;
    }

    public void setQualityContact(String qualityContact) {
        this.qualityContact = qualityContact;
    }

    public String getQualityContactPhone() {
        return qualityContactPhone;
    }

    public void setQualityContactPhone(String qualityContactPhone) {
        this.qualityContactPhone = qualityContactPhone;
    }

    public String getQualityContactEmail() {
        return qualityContactEmail;
    }

    public void setQualityContactEmail(String qualityContactEmail) {
        this.qualityContactEmail = qualityContactEmail;
    }

    public String getSupplierLimitedToToolManufacturing() {
        return supplierLimitedToToolManufacturing;
    }

    public void setSupplierLimitedToToolManufacturing(String supplierLimitedToToolManufacturing) {
        this.supplierLimitedToToolManufacturing = supplierLimitedToToolManufacturing;
    }

    public Date getDateLastSurveyed() {
        return dateLastSurveyed;
    }

    public void setDateLastSurveyed(Date dateLastSurveyed) {
        this.dateLastSurveyed = dateLastSurveyed;
    }

    public Date getDateSurveyDue() {
        return dateSurveyDue;
    }

    public void setDateSurveyDue(Date dateSurveyDue) {
        this.dateSurveyDue = dateSurveyDue;
    }

    public String getSurveyType() {
        return surveyType;
    }

    public void setSurveyType(String surveyType) {
        this.surveyType = surveyType;
    }

    public String getSurveyApprovedClass() {
        return surveyApprovedClass;
    }

    public void setSurveyApprovedClass(String surveyApprovedClass) {
        this.surveyApprovedClass = surveyApprovedClass;
    }

    public String getSurveyRequired() {
        return surveyRequired;
    }

    public void setSurveyRequired(String surveyRequired) {
        this.surveyRequired = surveyRequired;
    }

    public String getSurveyBy() {
        return surveyBy;
    }

    public void setSurveyBy(String surveyBy) {
        this.surveyBy = surveyBy;
    }

    public Date getDateFollowupDue() {
        return dateFollowupDue;
    }

    public void setDateFollowupDue(Date dateFollowupDue) {
        this.dateFollowupDue = dateFollowupDue;
    }

    public String getRatingLetterContactFirstName() {
        return ratingLetterContactFirstName;
    }

    public void setRatingLetterContactFirstName(String ratingLetterContactFirstName) {
        this.ratingLetterContactFirstName = ratingLetterContactFirstName;
    }

    public String getRatingLetterContactLastName() {
        return ratingLetterContactLastName;
    }

    public void setRatingLetterContactLastName(String ratingLetterContactLastName) {
        this.ratingLetterContactLastName = ratingLetterContactLastName;
    }

    public String getPrintGroup() {
        return printGroup;
    }

    public void setPrintGroup(String printGroup) {
        this.printGroup = printGroup;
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
    
  public boolean isIsSupplierViewOnly() {
        return isSupplierViewOnly;
    }

    public void setIsSupplierViewOnly(boolean isSupplierViewOnly) {
        this.isSupplierViewOnly = isSupplierViewOnly;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
    
    public String getRStatus() {
        return rStatus;
    }

    public void setRStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getEntidLdDoDaac() {
        return entidLdDoDaac;
    }

    public void setEntidLdDoDaac(String entidLdDoDaac) {
        this.entidLdDoDaac = entidLdDoDaac;
    }

    public String getEntidUnDuns() {
        return entidUnDuns;
    }

    public void setEntidUnDuns(String entidUnDuns) {
        this.entidUnDuns = entidUnDuns;
    }

    public String getEntidDCageCode() {
        return entidDCageCode;
    }

    public void setEntidDCageCode(String entidDCageCode) {
        this.entidDCageCode = entidDCageCode;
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
    public String getCommodityCode() { return commodityCode; }

    public void setCommodityCode(String commodityCode) { this.commodityCode = commodityCode; }

    public String getCalibrationSupplier() { return calibrationSupplier; }

    public void setCalibrationSupplier(String calibrationSupplier) { this.calibrationSupplier = calibrationSupplier; }

    public String getSuppressEscalationEmail() { return suppressEscalationEmail; }

    public void setSuppressEscalationEmail(String suppressEscalationEmail) { this.suppressEscalationEmail = suppressEscalationEmail; }

    public Date getHostLastImportDate() { return hostLastImportDate; }

    public void setHostLastImportDate(Date hostLastImportDate) { this.hostLastImportDate = hostLastImportDate; }

    public String getCompositeKey() {
        return compositeKey;
    }

    public void setCompositeKey(String compositeKey) {
        this.compositeKey = compositeKey;
    }
}
