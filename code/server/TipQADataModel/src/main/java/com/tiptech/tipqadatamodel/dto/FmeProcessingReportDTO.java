// LINT_TAG 824BAA3E16DC27C283EDDA791A182E596658E1FC34EC043B2526FE28FF14A438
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


public class FmeProcessingReportDTO {
    private String owner;
    private String fmeWhoResp;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dueDate;
    private String scheduleStatus;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date fmeExtension;
    private String category;

    //Risk Assessment
    private String riskAssessmentLevel;
    private String riskCompletedBy;
    private String riskCompleted;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRiskCompleted;
    private String processingText;

    private List<DataSegmentForReportDTO> dataSegmentList;

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getFmeWhoResp() {
        return fmeWhoResp;
    }

    public void setFmeWhoResp(String fmeWhoResp) {
        this.fmeWhoResp = fmeWhoResp;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public String getScheduleStatus() {
        return scheduleStatus;
    }

    public void setScheduleStatus(String scheduleStatus) {
        this.scheduleStatus = scheduleStatus;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public Date getFmeExtension() {
        return fmeExtension;
    }

    public void setFmeExtension(Date fmeExtension) {
        this.fmeExtension = fmeExtension;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getRiskAssessmentLevel() {
        return riskAssessmentLevel;
    }

    public void setRiskAssessmentLevel(String riskAssessmentLevel) {
        this.riskAssessmentLevel = riskAssessmentLevel;
    }

    public String getRiskCompletedBy() {
        return riskCompletedBy;
    }

    public void setRiskCompletedBy(String riskCompletedBy) {
        this.riskCompletedBy = riskCompletedBy;
    }

    public String getRiskCompleted() {
        return riskCompleted;
    }

    public void setRiskCompleted(String riskCompleted) {
        this.riskCompleted = riskCompleted;
    }

    public Date getDateRiskCompleted() {
        return dateRiskCompleted;
    }

    public void setDateRiskCompleted(Date dateRiskCompleted) {
        this.dateRiskCompleted = dateRiskCompleted;
    }

    public String getProcessingText() {
        return processingText;
    }

    public void setProcessingText(String processingText) {
        this.processingText = processingText;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }
}
