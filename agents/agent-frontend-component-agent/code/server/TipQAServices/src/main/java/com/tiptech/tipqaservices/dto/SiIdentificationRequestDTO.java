// LINT_TAG 68963311F650078DD15518C16ECDF272336734F0D09827CE3FDD9EF859C2FBC4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class SiIdentificationRequestDTO {
    private Long risn;
    private String masterBusinessUnit;
    private String partNumber;
    private String businessUnit;
    private String supplier;
    private String siteCode;
    private String inspStatus;
    private String manufacturer;
    private String poNumber;
    private Long poLine;
    private String isCriteriaCert;
    private String whoModified;
    private String beginningSn;
    private String endingSn;
    private String[] serials;
    private Integer lotQty;
    private String allowRiUseCriteriaStatus;
    private List<String> securityGroups;
    private boolean lockRecord;

    public List<String> getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List<String> securityGroups) {
        this.securityGroups = securityGroups;
    }
    
    public String getAllowRiUseCriteriaStatus() {
        return allowRiUseCriteriaStatus;
    }

    public void setAllowRiUseCriteriaStatus(String allowRiUseCriteriaStatus) {
        this.allowRiUseCriteriaStatus = allowRiUseCriteriaStatus;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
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

    public String getIsCriteriaCert() {
        return isCriteriaCert;
    }

    public void setIsCriteriaCert(String isCriteriaCert) {
        this.isCriteriaCert = isCriteriaCert;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getBeginningSn() {
        return beginningSn;
    }

    public void setBeginningSn(String beginningSn) {
        this.beginningSn = beginningSn;
    }

    public String getEndingSn() {
        return endingSn;
    }

    public void setEndingSn(String endingSn) {
        this.endingSn = endingSn;
    }

    public String[] getSerials() {
        return serials;
    }

    public void setSerials(String[] serials) {
        this.serials = serials;
    }

    public Integer getLotQty() {
        return lotQty;
    }

    public void setLotQty(Integer lotQty) {
        this.lotQty = lotQty;
    }

    public boolean isLockRecord() {
        return lockRecord;
    }

    public void setLockRecord(boolean lockRecord) {
        this.lockRecord = lockRecord;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "SI Identification request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
