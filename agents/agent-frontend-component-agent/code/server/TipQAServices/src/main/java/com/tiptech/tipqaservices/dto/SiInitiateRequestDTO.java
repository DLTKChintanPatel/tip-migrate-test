/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class SiInitiateRequestDTO {

    private Long risn;
    private String businessUnit;
    private String masterBusinessUnit;
    private String partNumber;
    private String partRevision;
    private String supplier;
    private String siteCode;
    private String manufacturer;
    private String poNumber;
    private Long poLine;
    private String isCriteriaCert;
    private String inspStatus;
    private String whoModified;
    private String beginningSn;
    private String endingSn;
    private String[] serials;
    private Integer lotQty;
    private Integer stepOrder;
    private Integer subStepOrder;
    private String inspectionType;
    private String allowRiUseCriteriaStatus;
    private long releaseNum;
    private String reinspect;

    public String getAllowRiUseCriteriaStatus() {
        return allowRiUseCriteriaStatus;
    }

    public void setAllowRiUseCriteriaStatus(String allowRiUseCriteriaStatus) {
        this.allowRiUseCriteriaStatus = allowRiUseCriteriaStatus;
    }

    public String getInspectionType() {
        return inspectionType;
    }

    public void setInspectionType(String inspectionType) {
        this.inspectionType = inspectionType;
    }

    public Integer getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Integer subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public Integer getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Integer stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Integer getLotQty() {
        return lotQty;
    }

    public void setLotQty(Integer lotQty) {
        this.lotQty = lotQty;
    }

    public String[] getSerials() {
        return serials;
    }

    public void setSerials(String[] serials) {
        this.serials = serials;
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

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getIsCriteriaCert() {
        return isCriteriaCert;
    }

    public void setIsCriteriaCert(String isCriteriaCert) {
        this.isCriteriaCert = isCriteriaCert;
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

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public String getReinspect() {
        return reinspect;
    }

    public void setReinspect(String reinspect) {
        this.reinspect = reinspect;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "SI Initiate request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
