// LINT_TAG B53648A923BE2621F5B7489B7C6F4D29C4B42E6396FECBA18650C716E2AA6B52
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
import java.util.Date;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author Dhaivat
 */
public class FindSupplierRequestDTO {

    private String supplier;
    private String siteCode;
    private String supplierName;
    private String supplierName2;
    private String srCategory;
    private String city;
    private String state;
    private String purchasingContact;
    private String qualityContact;
    private String supplierType;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateLastSurvayedFrom;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateLastSurvayedTo;
    private String certified;
    private String mrpStatus;
    private String mfgOnly;
    private String parentSupplierId;
    private String businessUnit;
    private String subtierType;
    private Map<String, Set<String>> supplierSiteCodeMap;
    private boolean useReqBuOnly;
    private String calibrationSupplier;
    private String suppressEscalationEmail;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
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

    public String getSupplierName2() {
        return supplierName2;
    }

    public void setSupplierName2(String supplierName2) {
        this.supplierName2 = supplierName2;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getPurchasingContact() {
        return purchasingContact;
    }

    public void setPurchasingContact(String purchasingContact) {
        this.purchasingContact = purchasingContact;
    }

    public String getQualityContact() {
        return qualityContact;
    }

    public void setQualityContact(String qualityContact) {
        this.qualityContact = qualityContact;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public Date getDateLastSurvayedFrom() {
        return dateLastSurvayedFrom;
    }

    public void setDateLastSurvayedFrom(Date dateLastSurvayedFrom) {
        this.dateLastSurvayedFrom = dateLastSurvayedFrom;
    }

    public Date getDateLastSurvayedTo() {
        return dateLastSurvayedTo;
    }

    public void setDateLastSurvayedTo(Date dateLastSurvayedTo) {
        this.dateLastSurvayedTo = dateLastSurvayedTo;
    }

    public String getCertified() {
        return certified;
    }

    public void setCertified(String certified) {
        this.certified = certified;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public String getMfgOnly() {
        return mfgOnly;
    }

    public void setMfgOnly(String mfgOnly) {
        this.mfgOnly = mfgOnly;
    }

    public String getParentSupplierId() {
        return parentSupplierId;
    }

    public void setParentSupplierId(String parentSupplierId) {
        this.parentSupplierId = parentSupplierId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSubtierType() {
        return subtierType;
    }

    public void setSubtierType(String subtierType) {
        this.subtierType = subtierType;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    public boolean getUseReqBuOnly() {
        return useReqBuOnly;
    }

    public void setUseReqBuOnly(boolean useReqBuOnly) {
        this.useReqBuOnly = useReqBuOnly;
    }

    public String getCalibrationSupplier() {
        return calibrationSupplier;
    }

    public void setCalibrationSupplier(String calibrationSupplier) {
        this.calibrationSupplier = calibrationSupplier;
    }

    public String getSuppressEscalationEmail() {
        return suppressEscalationEmail;
    }

    public void setSuppressEscalationEmail(String suppressEscalationEmail) {
        this.suppressEscalationEmail = suppressEscalationEmail;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Find Supplier request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
