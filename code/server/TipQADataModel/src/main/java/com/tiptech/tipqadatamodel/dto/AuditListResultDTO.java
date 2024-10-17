// LINT_TAG CC47DBE4EA4874260B6C99FAE2F7797EC2B666AA557D80DAA082D604C0EBA6D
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
 * @author Dhaivat
 */
public class AuditListResultDTO {

    private long amsn;
    private String auditType;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date scheduledDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateStarted;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateCompleted;
    private String auditStatus;
    private String supplier;
    private String supplierName;
    private String project;
    private String location;
    private String factoryCode;
    private String passFail;
    private String inspBy;
    private String inspByName;
    private String assignedTo;
    private String assignedToName;
    private String toBeAudited;
    private String toBeAuditedName;
    private String businessUnit;
    private long revision;
    private String auditPerformedBy;
    private String auditperformedByName;
    private String programCode;
    private long auditTypeRev;
    private String customerNumber;
    private String customerName;
    private String siteCode;
    private String summary;
    private String scheduleComments;
    private String auditApproved;
    private String whoApproved;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateApproved;
    private String contract;
    private String priorityRating;
    private Boolean isAuditViewOnly;
    private List<CustomDataDTO> additionalFields;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private  String whoModified;
    private BigDecimal pcntPassed;
    private Long totalPassed;
    private Long totalFailed;
    private BigDecimal pcntMaxWeighted;
    private BigDecimal totalScore;
    private BigDecimal totalPossible;
    private BigDecimal totalWeighted;
    private BigDecimal totalPosWeighted;
    private String projectDesc;
    private String RStatus;


    public AuditListResultDTO() {
    }

    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public String getAuditType() {
        return auditType;
    }

    public void setAuditType(String auditType) {
        this.auditType = auditType;
    }

    public Date getScheduledDate() {
        return scheduledDate;
    }

    public void setScheduledDate(Date scheduledDate) {
        this.scheduledDate = scheduledDate;
    }

    public Date getDateStarted() {
        return dateStarted;
    }

    public void setDateStarted(Date dateStarted) {
        this.dateStarted = dateStarted;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getAuditStatus() {
        return auditStatus;
    }

    public void setAuditStatus(String auditStatus) {
        this.auditStatus = auditStatus;
    }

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

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public long getAuditTypeRev() {
        return auditTypeRev;
    }

    public void setAuditTypeRev(long auditTypeRev) {
        this.auditTypeRev = auditTypeRev;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getPassFail() {
        return passFail;
    }

    public void setPassFail(String passFail) {
        this.passFail = passFail;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public String getInspByName() {
        return inspByName;
    }

    public void setInspByName(String inspByName) {
        this.inspByName = inspByName;
    }

    public String getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(String assignedTo) {
        this.assignedTo = assignedTo;
    }

    public String getAssignedToName() {
        return assignedToName;
    }

    public void setAssignedToName(String assignedToName) {
        this.assignedToName = assignedToName;
    }

    public String getToBeAudited() {
        return toBeAudited;
    }

    public void setToBeAudited(String toBeAudited) {
        this.toBeAudited = toBeAudited;
    }

    public String getToBeAuditedName() {
        return toBeAuditedName;
    }

    public void setToBeAuditedName(String toBeAuditedName) {
        this.toBeAuditedName = toBeAuditedName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getAuditPerformedBy() {
        return auditPerformedBy;
    }

    public void setAuditPerformedBy(String auditPerformedBy) {
        this.auditPerformedBy = auditPerformedBy;
    }

    public String getAuditperformedByName() {
        return auditperformedByName;
    }

    public void setAuditperformedByName(String auditperformedByName) {
        this.auditperformedByName = auditperformedByName;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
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

    public String getAuditApproved() {
        return auditApproved;
    }

    public void setAuditApproved(String auditApproved) {
        this.auditApproved = auditApproved;
    }

    public String getWhoApproved() {
        return whoApproved;
    }

    public void setWhoApproved(String whoApproved) {
        this.whoApproved = whoApproved;
    }

    public Date getDateApproved() {
        return dateApproved;
    }

    public void setDateApproved(Date dateApproved) {
        this.dateApproved = dateApproved;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public Boolean getIsAuditViewOnly() {
        return isAuditViewOnly;
    }

    public void setIsAuditViewOnly(Boolean isAuditViewOnly) {
        this.isAuditViewOnly = isAuditViewOnly;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public BigDecimal getPcntPassed() {
        return pcntPassed;
    }

    public void setPcntPassed(BigDecimal pcntPassed) {
        this.pcntPassed = pcntPassed;
    }

    public Long getTotalPassed() {
        return totalPassed;
    }

    public void setTotalPassed(Long totalPassed) {
        this.totalPassed = totalPassed;
    }

    public Long getTotalFailed() {
        return totalFailed;
    }

    public void setTotalFailed(Long totalFailed) {
        this.totalFailed = totalFailed;
    }

    public BigDecimal getPcntMaxWeighted() {
        return pcntMaxWeighted;
    }

    public void setPcntMaxWeighted(BigDecimal pcntMaxWeighted) {
        this.pcntMaxWeighted = pcntMaxWeighted;
    }

    public BigDecimal getTotalScore() {
        return totalScore;
    }

    public void setTotalScore(BigDecimal totalScore) {
        this.totalScore = totalScore;
    }

    public BigDecimal getTotalPossible() {
        return totalPossible;
    }

    public void setTotalPossible(BigDecimal totalPossible) {
        this.totalPossible = totalPossible;
    }

    public BigDecimal getTotalWeighted() {
        return totalWeighted;
    }

    public void setTotalWeighted(BigDecimal totalWeighted) {
        this.totalWeighted = totalWeighted;
    }

    public BigDecimal getTotalPosWeighted() {
        return totalPosWeighted;
    }

    public void setTotalPosWeighted(BigDecimal totalPosWeighted) {
        this.totalPosWeighted = totalPosWeighted;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    @Override
    public String toString() {
        return "AuditListResultDTO{" + "amsn=" + amsn + ", auditType=" + auditType + ", scheduledDate=" + scheduledDate + ", dateStarted=" + dateStarted + ", dateCompleted=" + dateCompleted + ", auditStatus=" + auditStatus + ", supplier=" + supplier + ", supplierName=" + supplierName + ", project=" + project + ", location=" + location + ", factoryCode=" + factoryCode + ", passFail=" + passFail + ", inspBy=" + inspBy + ", inspByName=" + inspByName + ", assignedTo=" + assignedTo + ", assignedToName=" + assignedToName + ", toBeAudited=" + toBeAudited + ", toBeAuditedName=" + toBeAuditedName + ", businessUnit=" + businessUnit + ", revision=" + revision + ", auditPerformedBy=" + auditPerformedBy + ", auditperformedByName=" + auditperformedByName + ", programCode=" + programCode + ", auditTypeRev=" + auditTypeRev + ", customerNumber=" + customerNumber + ", customerName=" + customerName + ", siteCode=" + siteCode + ", summary=" + summary + ", scheduleComments=" + scheduleComments + ", auditApproved=" + auditApproved + ", whoApproved=" + whoApproved + ", dateApproved=" + dateApproved + ", contract=" + contract + ", priorityRating=" + priorityRating + ", isAuditViewOnly=" + isAuditViewOnly + ", additionalFields=" + additionalFields + '}';
    }

    
}
