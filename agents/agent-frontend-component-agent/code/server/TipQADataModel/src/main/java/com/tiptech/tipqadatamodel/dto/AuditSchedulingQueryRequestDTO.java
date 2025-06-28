// LINT_TAG B359DF49ED7705CCC192290CA8DAB53CC5E91151F05F098CF7B8038D305173EC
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
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AuditSchedulingQueryRequestDTO{
    private long amSn;
    private String supplierNumber;
    private String siteCode;
    private String locationCode;
    private String factoryCode;
    private String programCode;
    private String project;
    private String auditedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateAuditDueFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateAuditDueTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)    
    private Date dateStartedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateStartedTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompletedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompletedTo;
    private String assignedTo;
    private String toBeAudited;
    private String auditStatus;
    private String customer;
    private String fracasIdentifier;
    private String summary;
    private String scheduleComments;
    private String partNumber;
    private String processCode;
    private String commodityCode;
    private String auditApproved;
    private String approvedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateApprovedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateApprovedTo;
    private List<String> auditTypeList;
    private String rStatus;
    private String partGroup;
    private String businessUnit;
    private String loginId;

    public long getAmSn() {
        return amSn;
    }

    public void setAmSn(long amSn) {
        this.amSn = amSn;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getAuditedBy() {
        return auditedBy;
    }

    public void setAuditedBy(String auditedBy) {
        this.auditedBy = auditedBy;
    }

    public String getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(String assignedTo) {
        this.assignedTo = assignedTo;
    }

    public String getToBeAudited() {
        return toBeAudited;
    }

    public void setToBeAudited(String toBeAudited) {
        this.toBeAudited = toBeAudited;
    }

    public String getAuditStatus() {
        return auditStatus;
    }

    public void setAuditStatus(String auditStatus) {
        this.auditStatus = auditStatus;
    }

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getFracasIdentifier() {
        return fracasIdentifier;
    }

    public void setFracasIdentifier(String fracasIdentifier) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getScheduleComments() {
        return scheduleComments;
    }

    public void setScheduleComments(String scheduleComments) {
        this.scheduleComments = scheduleComments;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getAuditApproved() {
        return auditApproved;
    }

    public void setAuditApproved(String auditApproved) {
        this.auditApproved = auditApproved;
    }

    public String getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(String approvedBy) {
        this.approvedBy = approvedBy;
    }


    public List<String> getAuditTypeList() {
        return auditTypeList;
    }

    public void setAuditTypeList(List<String> auditTypeList) {
        this.auditTypeList = auditTypeList;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Date getDateAuditDueFrom() {
        return dateAuditDueFrom;
    }

    public void setDateAuditDueFrom(Date dateAuditDueFrom) {
        this.dateAuditDueFrom = dateAuditDueFrom;
    }

    public Date getDateAuditDueTo() {
        return dateAuditDueTo;
    }

    public void setDateAuditDueTo(Date dateAuditDueTo) {
        this.dateAuditDueTo = dateAuditDueTo;
    }

    public Date getDateStartedFrom() {
        return dateStartedFrom;
    }

    public void setDateStartedFrom(Date dateStartedFrom) {
        this.dateStartedFrom = dateStartedFrom;
    }

    public Date getDateStartedTo() {
        return dateStartedTo;
    }

    public void setDateStartedTo(Date dateStartedTo) {
        this.dateStartedTo = dateStartedTo;
    }

    public Date getDateCompletedFrom() {
        return dateCompletedFrom;
    }

    public void setDateCompletedFrom(Date dateCompletedFrom) {
        this.dateCompletedFrom = dateCompletedFrom;
    }

    public Date getDateCompletedTo() {
        return dateCompletedTo;
    }

    public void setDateCompletedTo(Date dateCompletedTo) {
        this.dateCompletedTo = dateCompletedTo;
    }

    public Date getDateApprovedFrom() {
        return dateApprovedFrom;
    }

    public void setDateApprovedFrom(Date dateApprovedFrom) {
        this.dateApprovedFrom = dateApprovedFrom;
    }

    public Date getDateApprovedTo() {
        return dateApprovedTo;
    }

    public void setDateApprovedTo(Date dateApprovedTo) {
        this.dateApprovedTo = dateApprovedTo;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Audit Scheduling Query request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "AuditSchedulingQueryRequestDTO{" + "amSn=" + amSn + ", supplierNumber=" + supplierNumber + ", siteCode=" + siteCode + ", locationCode=" + locationCode + ", factoryCode=" + factoryCode + ", programCode=" + programCode + ", project=" + project + ", auditedBy=" + auditedBy + ", dateAuditDueFrom=" + dateAuditDueFrom + ", dateAuditDueTo=" + dateAuditDueTo + ", dateStartedFrom=" + dateStartedFrom + ", dateStartedTo=" + dateStartedTo + ", dateCompletedFrom=" + dateCompletedFrom + ", dateCompletedTo=" + dateCompletedTo + ", assignedTo=" + assignedTo + ", toBeAudited=" + toBeAudited + ", auditStatus=" + auditStatus + ", customer=" + customer + ", fracasIdentifier=" + fracasIdentifier + ", summary=" + summary + ", scheduleComments=" + scheduleComments + ", partNumber=" + partNumber + ", processCode=" + processCode + ", commodityCode=" + commodityCode + ", auditApproved=" + auditApproved + ", approvedBy=" + approvedBy + ", dateApprovedFrom=" + dateApprovedFrom + ", dateApprovedTo=" + dateApprovedTo + ", auditTypeList=" + auditTypeList + ", rStatus=" + rStatus + ", partGroup=" + partGroup + ", businessUnit=" + businessUnit + ", loginId=" + loginId + '}';
    }
    
    
    
}
