// LINT_TAG 33D2B7E5B7BCFA146A8A63BD2B5E345F68842578B69CA58D572521AC9A7FDEC1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;


public class ApqTaskPlanReportDTO {
    private String taskCode;
    private String taskDesc;
    private String taskStatus;
    private Date scheduledStartDate;
    private Date dateActionDue;
    private Date dateExtended;
    private Date dateCompleted;
    private String assignTo;
    private BigDecimal percentComplete;
    private List<MemoTextForReportDTO> resultsText;
    private List<MemoTextForReportDTO> taskPlanText;    //instruction text
    private String isHeader;
    private List<String> resultsAttachmentsNames;
    private List<String> instructionAttachmentsNames;

    public String getTaskCode() {
        return taskCode;
    }

    public void setTaskCode(String taskCode) {
        this.taskCode = taskCode;
    }

    public String getTaskDesc() {
        return taskDesc;
    }

    public void setTaskDesc(String taskDesc) {
        this.taskDesc = taskDesc;
    }

    public String getTaskStatus() {
        return taskStatus;
    }

    public void setTaskStatus(String taskStatus) {
        this.taskStatus = taskStatus;
    }

    public Date getScheduledStartDate() {
        return scheduledStartDate;
    }

    public void setScheduledStartDate(Date scheduledStartDate) {
        this.scheduledStartDate = scheduledStartDate;
    }

    public Date getDateActionDue() {
        return dateActionDue;
    }

    public void setDateActionDue(Date dateActionDue) {
        this.dateActionDue = dateActionDue;
    }

    public Date getDateExtended() {
        return dateExtended;
    }

    public void setDateExtended(Date dateExtended) {
        this.dateExtended = dateExtended;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
    }

    public BigDecimal getPercentComplete() {
        return percentComplete;
    }

    public void setPercentComplete(BigDecimal percentComplete) {
        this.percentComplete = percentComplete;
    }

    public List<MemoTextForReportDTO> getResultsText() {
        return resultsText;
    }

    public void setResultsText(List<MemoTextForReportDTO> resultsText) {
        this.resultsText = resultsText;
    }

    public List<MemoTextForReportDTO> getTaskPlanText() {
        return taskPlanText;
    }

    public void setTaskPlanText(List<MemoTextForReportDTO> taskPlanText) {
        this.taskPlanText = taskPlanText;
    }

    public String getIsHeader() {
        return isHeader;
    }

    public void setIsHeader(String isHeader) {
        this.isHeader = isHeader;
    }

    public List<String> getResultsAttachmentsNames() {
        return resultsAttachmentsNames;
    }

    public void setResultsAttachmentsNames(List<String> resultsAttachmentsNames) {
        this.resultsAttachmentsNames = resultsAttachmentsNames;
    }

    public List<String> getInstructionAttachmentsNames() {
        return instructionAttachmentsNames;
    }

    public void setInstructionAttachmentsNames(List<String> instructionAttachmentsNames) {
        this.instructionAttachmentsNames = instructionAttachmentsNames;
    }
}
