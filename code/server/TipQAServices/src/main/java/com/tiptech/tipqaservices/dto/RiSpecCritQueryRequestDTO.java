// LINT_TAG 9FC09540905C12BDF8E606C95377883DC1D16A6A30ACF3A358E53560A40A4C4F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class RiSpecCritQueryRequestDTO {
    private String partNumber;
    private String partRevision;
    private String supplier;
    private String siteCode;
    private String manufacturer;
    private String poNumber;
    private Long poLine;
    private String customer;
    private String critCode;
    private Date dateRevisedFrom;
    private Date dateRevisedTo;
    private String revisedBy;
    private String skillLevel;
    private String accountability;
    private String businessUnit;
    private boolean includeChildBU;
    private String rStatus;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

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

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Date getDateRevisedFrom() {
        return dateRevisedFrom;
    }

    public void setDateRevisedFrom(Date dateRevisedFrom) {
        this.dateRevisedFrom = dateRevisedFrom;
    }

    public Date getDateRevisedTo() {
        return dateRevisedTo;
    }

    public void setDateRevisedTo(Date dateRevisedTo) {
        this.dateRevisedTo = dateRevisedTo;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getAccountability() {
        return accountability;
    }

    public void setAccountability(String accountability) {
        this.accountability = accountability;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIncludeChildBU() {
        return includeChildBU;
    }

    public void setIncludeChildBU(boolean includeChildBU) {
        this.includeChildBU = includeChildBU;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }


    
    
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
