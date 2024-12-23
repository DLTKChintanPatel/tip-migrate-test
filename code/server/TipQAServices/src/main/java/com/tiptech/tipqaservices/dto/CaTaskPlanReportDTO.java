/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;

import java.util.Date;
import java.util.List;


public class CaTaskPlanReportDTO {
    
    private String correctCode;
    private String correctLongDesc;
    private Long taskSequence;
    private String caLetter;
    private String assignTo;
    private Date dateActionDue;
    private Date dateExtended;
    private String extendedBy;
    private Date dateVerified;
    private String verifiedBy;
    private String taskPlanText;    //instruction text
    private String followUpText;
    private List<String> taskPlanAttachmentNames;
    private List<String> followUpAttachmentsNames;
    private List<MemoTextForReportDTO> taskPlanMemoText;
    private List<MemoTextForReportDTO> followUpMemoText;

    public String getCorrectCode() {
        return correctCode;
    }

    public void setCorrectCode(String correctCode) {
        this.correctCode = correctCode;
    }

    public String getCorrectLongDesc() {
        return correctLongDesc;
    }

    public void setCorrectLongDesc(String correctLongDesc) {
        this.correctLongDesc = correctLongDesc;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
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

    public String getExtendedBy() {
        return extendedBy;
    }

    public void setExtendedBy(String extendedBy) {
        this.extendedBy = extendedBy;
    }

    public Date getDateVerified() {
        return dateVerified;
    }

    public void setDateVerified(Date dateVerified) {
        this.dateVerified = dateVerified;
    }

    public String getVerifiedBy() {
        return verifiedBy;
    }

    public void setVerifiedBy(String verifiedBy) {
        this.verifiedBy = verifiedBy;
    }

    public String getTaskPlanText() {
        return taskPlanText;
    }

    public void setTaskPlanText(String taskPlanText) {
        this.taskPlanText = taskPlanText;
    }

    public String getFollowUpText() {
        return followUpText;
    }

    public void setFollowUpText(String followUpText) {
        this.followUpText = followUpText;
    }

    public List<String> getTaskPlanAttachmentNames() {
        return taskPlanAttachmentNames;
    }

    public void setTaskPlanAttachmentNames(List<String> taskPlanAttachmentNames) {
        this.taskPlanAttachmentNames = taskPlanAttachmentNames;
    }

    public List<String> getFollowUpAttachmentsNames() {
        return followUpAttachmentsNames;
    }

    public void setFollowUpAttachmentsNames(List<String> followUpAttachmentsNames) {
        this.followUpAttachmentsNames = followUpAttachmentsNames;
    }

    public List<MemoTextForReportDTO> getTaskPlanMemoText() {
        return taskPlanMemoText;
    }

    public void setTaskPlanMemoText(List<MemoTextForReportDTO> taskPlanMemoText) {
        this.taskPlanMemoText = taskPlanMemoText;
    }

    public List<MemoTextForReportDTO> getFollowUpMemoText() {
        return followUpMemoText;
    }

    public void setFollowUpMemoText(List<MemoTextForReportDTO> followUpMemoText) {
        this.followUpMemoText = followUpMemoText;
    }

}
