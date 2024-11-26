// LINT_TAG FE42B7F3F2C2721B4167F0691985502DF0E82465666F8C2E4102A2ABB732269A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author tab
 */
public class GTaskPlanDTO {
    
    // Not in the Db
    private int index;
    private boolean isExistInDb;
    private String resultsText;
    private String taskPlanText;
    private String taskPlanType;
    //Db Fields
    private long tpsn;
    private String businessUnit;
    private long parentTpsn;
    private long sn;
    private String moduleType;
    private String taskCode;
    private String taskDesc;
    private Long taskPlanMtsn;
    private long attachGrpTaskPlan;
    private String isTaskPlanTextRevised;
    private String assignTo;
    private Long daysRequired;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateActionDue;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateExtended;
    private String extendedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateVerified;
    private String verifiedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private String lastEscLoginid;
    private long revision;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private Long taskId;
    private Long predecessorId;
    private Long escsn;
    private Long taskSequence;
    private Long taskResultMtsn;
    private long attachGrpTaskResult;
    private String isTaskResultTextRevised;
    private String header;
    private String reasonDateExtended;

    public int getIndex() {
        return index;
    }

    public void setIndex(int index) {
        this.index = index;
    }

    public boolean isIsExistInDb() {
        return isExistInDb;
    }

    public void setIsExistInDb(boolean isExistInDb) {
        this.isExistInDb = isExistInDb;
    }

    public String getResultsText() {
        return resultsText;
    }

    public void setResultsText(String resultsText) {
        this.resultsText = resultsText;
    }

    public String getTaskPlanText() {
        return taskPlanText;
    }

    public void setTaskPlanText(String taskPlanText) {
        this.taskPlanText = taskPlanText;
    }

    public String getTaskPlanType() {
        return taskPlanType;
    }

    public void setTaskPlanType(String taskPlanType) {
        this.taskPlanType = taskPlanType;
    }

    public long getTpsn() {
        return tpsn;
    }

    public void setTpsn(long tpsn) {
        this.tpsn = tpsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getParentTpsn() {
        return parentTpsn;
    }

    public void setParentTpsn(long parentTpsn) {
        this.parentTpsn = parentTpsn;
    }

    public long getSn() {
        return sn;
    }

    public void setSn(long sn) {
        this.sn = sn;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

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

    public Long getTaskPlanMtsn() {
        return taskPlanMtsn;
    }

    public void setTaskPlanMtsn(Long taskPlanMtsn) {
        this.taskPlanMtsn = taskPlanMtsn;
    }

    public long getAttachGrpTaskPlan() {
        return attachGrpTaskPlan;
    }

    public void setAttachGrpTaskPlan(long attachGrpTaskPlan) {
        this.attachGrpTaskPlan = attachGrpTaskPlan;
    }

    public String getIsTaskPlanTextRevised() {
        return isTaskPlanTextRevised;
    }

    public void setIsTaskPlanTextRevised(String isTaskPlanTextRevised) {
        this.isTaskPlanTextRevised = isTaskPlanTextRevised;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
    }

    public Long getDaysRequired() {
        return daysRequired;
    }

    public void setDaysRequired(Long daysRequired) {
        this.daysRequired = daysRequired;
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

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public String getLastEscLoginid() {
        return lastEscLoginid;
    }

    public void setLastEscLoginid(String lastEscLoginid) {
        this.lastEscLoginid = lastEscLoginid;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public Long getPredecessorId() {
        return predecessorId;
    }

    public void setPredecessorId(Long predecessorId) {
        this.predecessorId = predecessorId;
    }

    public Long getEscsn() {
        return escsn;
    }

    public void setEscsn(Long escsn) {
        this.escsn = escsn;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public Long getTaskResultMtsn() {
        return taskResultMtsn;
    }

    public void setTaskResultMtsn(Long taskResultMtsn) {
        this.taskResultMtsn = taskResultMtsn;
    }

    public long getAttachGrpTaskResult() {
        return attachGrpTaskResult;
    }

    public void setAttachGrpTaskResult(long attachGrpTaskResult) {
        this.attachGrpTaskResult = attachGrpTaskResult;
    }

    public String getIsTaskResultTextRevised() {
        return isTaskResultTextRevised;
    }

    public void setIsTaskResultTextRevised(String isTaskResultTextRevised) {
        this.isTaskResultTextRevised = isTaskResultTextRevised;
    }

    public String getHeader() {
        return header;
    }

    public void setHeader(String header) {
        this.header = header;
    }

    @Override
    public String toString() {
        return "GTaskPlanDTO{" + "index=" + index + ", isExistInDb=" + isExistInDb + ", resultsText=" + resultsText + ", taskPlanText=" + taskPlanText + ", taskPlanType=" + taskPlanType + ", tpsn=" + tpsn + ", businessUnit=" + businessUnit + ", parentTpsn=" + parentTpsn + ", sn=" + sn + ", moduleType=" + moduleType + ", taskCode=" + taskCode + ", taskDesc=" + taskDesc + ", taskPlanMtsn=" + taskPlanMtsn + ", attachGrpTaskPlan=" + attachGrpTaskPlan + ", isTaskPlanTextRevised=" + isTaskPlanTextRevised + ", assignTo=" + assignTo + ", daysRequired=" + daysRequired + ", dateActionDue=" + dateActionDue + ", dateExtended=" + dateExtended + ", extendedBy=" + extendedBy + ", dateVerified=" + dateVerified + ", verifiedBy=" + verifiedBy + ", nextEscDate=" + nextEscDate + ", lastEscLoginid=" + lastEscLoginid + ", revision=" + revision + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", taskId=" + taskId + ", predecessorId=" + predecessorId + ", escsn=" + escsn + ", taskSequence=" + taskSequence + ", taskResultMtsn=" + taskResultMtsn + ", attachGrpTaskResult=" + attachGrpTaskResult + ", isTaskResultTextRevised=" + isTaskResultTextRevised + ", header=" + header + '}';
    }

    public String getReasonDateExtended() {
        return reasonDateExtended;
    }

    public void setReasonDateExtended(String reasonDateExtended) {
        this.reasonDateExtended = reasonDateExtended;
    }
}
