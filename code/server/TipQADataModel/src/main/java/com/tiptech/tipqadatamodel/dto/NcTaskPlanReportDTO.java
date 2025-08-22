// LINT_TAG 3FDD6D526B10715D8A1EBB4C11CC0605B5BA295FC5FFD3FEFF6A2819241992FC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;


public class NcTaskPlanReportDTO {
    private String taskCode;
    private String taskDesc;
    private String ncLetter;
    private String taskComplete;
    private String completedBy;
    private String inspectComplete;
    private String assignTo;
    private Date dateActionDue;
    private Date dateExtended;
    private Date dateCompleted;
    private Date dateInspected;
    private String inspectedBy;
    private Long taskSequence;
    private String extendedBy;
    private List<MemoTextForReportDTO> resultsContent;
    private List<MemoTextForReportDTO> taskInstructionsContent;    //instruction text
    private List<String> resultsAttachmentsNames;
    private List<String> instructionAttachmentsNames;
    private Long lineNumber;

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

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public String getTaskComplete() {
        return taskComplete;
    }

    public void setTaskComplete(String taskComplete) {
        this.taskComplete = taskComplete;
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
    }

    public String getInspectComplete() {
        return inspectComplete;
    }

    public void setInspectComplete(String inspectComplete) {
        this.inspectComplete = inspectComplete;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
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

    public Date getDateInspected() {
        return dateInspected;
    }

    public void setDateInspected(Date dateInspected) {
        this.dateInspected = dateInspected;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public String getExtendedBy() {
        return extendedBy;
    }

    public void setExtendedBy(String extendedBy) {
        this.extendedBy = extendedBy;
    }

    public List<MemoTextForReportDTO> getResultsContent() {
        return resultsContent;
    }

    public void setResultsContent(List<MemoTextForReportDTO> resultsContent) {
        this.resultsContent = resultsContent;
    }

    public List<MemoTextForReportDTO> getTaskInstructionsContent() {
        return taskInstructionsContent;
    }

    public void setTaskInstructionsContent(List<MemoTextForReportDTO> taskInstructionsContent) {
        this.taskInstructionsContent = taskInstructionsContent;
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

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }
}
