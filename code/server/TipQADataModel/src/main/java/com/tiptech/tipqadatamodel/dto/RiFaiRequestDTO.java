// LINT_TAG E936786DAA1644BF5322949122CECA1BD17B20A4AEBE3A28FCF90ABD176C76FC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author Anand
 */
public class RiFaiRequestDTO extends BaseDTO{
    
    private String partNumber;
    private String partRevision;
    private String manufacturer;
    @JsonProperty("vnumber")
    private String VNumber;
    private String siteCode;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date firstDate;
    private String partType;
    private String faiType;
    private String reviewedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date reviewDate;
    private String faiOrgCode;
    private String poNumber;
    private Long risn;
    private String faiComplete;
    private String completedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateCompleted;
    private String hardCopy;
     private String businessUnit;
     private boolean includeMbu;
     private boolean filterWithFirstRcptKeyRel = false;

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

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Date getFirstDate() {
        return firstDate;
    }

    public void setFirstDate(Date firstDate) {
        this.firstDate = firstDate;
    }

    public String getPartType() {
        return partType;
    }

    public void setPartType(String partType) {
        this.partType = partType;
    }

    public String getFaiType() {
        return faiType;
    }

    public void setFaiType(String faiType) {
        this.faiType = faiType;
    }

    public String getReviewedBy() {
        return reviewedBy;
    }

    public void setReviewedBy(String reviewedBy) {
        this.reviewedBy = reviewedBy;
    }

    public Date getReviewDate() {
        return reviewDate;
    }

    public void setReviewDate(Date reviewDate) {
        this.reviewDate = reviewDate;
    }

    public String getFaiOrgCode() {
        return faiOrgCode;
    }

    public void setFaiOrgCode(String faiOrgCode) {
        this.faiOrgCode = faiOrgCode;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getFaiComplete() {
        return faiComplete;
    }

    public void setFaiComplete(String faiComplete) {
        this.faiComplete = faiComplete;
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getHardCopy() {
        return hardCopy;
    }

    public void setHardCopy(String hardCopy) {
        this.hardCopy = hardCopy;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIncludeMbu() {
        return includeMbu;
    }

    public void setIncludeMbu(boolean includeMbu) {
        this.includeMbu = includeMbu;
    }

    public boolean isFilterWithFirstRcptKeyRel() {
        return filterWithFirstRcptKeyRel;
    }

    public void setFilterWithFirstRcptKeyRel(boolean filterWithFirstRcptKeyRel) {
        this.filterWithFirstRcptKeyRel = filterWithFirstRcptKeyRel;
    }
}
