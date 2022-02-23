// LINT_TAG E02B98C7D05FEA5F08CBC9E293117C84814246ACF85DEF79C07E6057FA16253B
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
 * @author rs
 */
public class AuditScheduleCalendarReportRequestDTO extends BaseRequestDTO{
    
    private Long amSn;
    private String supplier;
    private String siteCode;
    private String location;
    private String project;
    private String factoryCode;
    private String assignedTo;
    private String toBeAudited;
    private String partNumber;
    private String processCode;
    private String programCode;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date toDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date fromDate;
    private List<String> auditType;
    private boolean showInactive;
    
    private boolean waitingAudit;
    private boolean startedAudit;
    private boolean completedAudit;

    private String groupBy;

    private String dateTo;
    private String dateFrom;
    
    private List<String> auditStatus;

    public Long getAmSn() {
        return amSn;
    }

    public void setAmSn(Long amSn) {
        this.amSn = amSn;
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

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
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

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public List<String> getAuditType() {
        return auditType;
    }

    public void setAuditType(List<String> auditType) {
        this.auditType = auditType;
    }

    public boolean isShowInactive() {
        return showInactive;
    }

    public void setShowInactive(boolean showInactive) {
        this.showInactive = showInactive;
    }

    public boolean isWaitingAudit() {
        return waitingAudit;
    }

    public void setWaitingAudit(boolean waitingAudit) {
        this.waitingAudit = waitingAudit;
    }

    public boolean isStartedAudit() {
        return startedAudit;
    }

    public void setStartedAudit(boolean startedAudit) {
        this.startedAudit = startedAudit;
    }

    public boolean isCompletedAudit() {
        return completedAudit;
    }

    public void setCompletedAudit(boolean completedAudit) {
        this.completedAudit = completedAudit;
    }

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }

    public String getDateTo() {
        return dateTo;
    }

    public void setDateTo(String dateTo) {
        this.dateTo = dateTo;
    }

    public String getDateFrom() {
        return dateFrom;
    }

    public void setDateFrom(String dateFrom) {
        this.dateFrom = dateFrom;
    }

    public List<String> getAuditStatus() {
        return auditStatus;
    }

    public void setAuditStatus(List<String> auditStatus) {
        this.auditStatus = auditStatus;
    }
}
