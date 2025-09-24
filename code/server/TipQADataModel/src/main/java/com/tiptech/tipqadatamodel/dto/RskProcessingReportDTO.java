// LINT_TAG 37D785C3FB815A786EEE7E9C0B38832F624EDA3B19F27A12B99F0D5085858291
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


public class RskProcessingReportDTO {
    private String owner;
    private String rskWhoResp;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dueDate;
    private String scheduleStatus;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date rskExtension;
    private String category;

    //Risk Assessment
    private String riskAssessmentLevel;
    private String riskCompletedBy;
    private String riskCompleted;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRiskCompleted;
    private List<MemoTextForReportDTO> processingTextContent;

    private List<DataSegmentForReportDTO> dataSegmentList;

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getRskWhoResp() {
        return rskWhoResp;
    }

    public void setRskWhoResp(String rskWhoResp) {
        this.rskWhoResp = rskWhoResp;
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

    public Date getRskExtension() {
        return rskExtension;
    }

    public void setRskExtension(Date rskExtension) {
        this.rskExtension = rskExtension;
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

    public List<MemoTextForReportDTO> getProcessingTextContent() {
        return processingTextContent;
    }

    public void setProcessingTextContent(List<MemoTextForReportDTO> processingTextContent) {
        this.processingTextContent = processingTextContent;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }
}
