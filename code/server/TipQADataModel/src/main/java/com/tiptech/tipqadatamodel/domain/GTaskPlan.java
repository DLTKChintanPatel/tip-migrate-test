// LINT_TAG C47D195B86D6D9D4368A08C2FE46C91A714112AF00E88415297779B14708CF15
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author tab
 */
public class GTaskPlan extends DomainBase {
    private GTaskPlanId gTaskPlanId;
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
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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
    //nonDB
    private String taskCompletion;

    public GTaskPlan() {
        this.gTaskPlanId = new GTaskPlanId();
    }

    public GTaskPlan(long tpsn, String businessUnit, long parentTpsn, long sn, String moduleType, String taskCode, String taskDesc, Long taskPlanMtsn, long attachGrpTaskPlan, String isTaskPlanTextRevised, String assignTo, Long daysRequired, Date dateActionDue, Date dateExtended, String extendedBy, Date dateVerified, String verifiedBy, Date nextEscDate, String lastEscLoginid, long revision, String whoModified, Date dateModified, Long taskId, Long predecessorId, Long escsn, Long taskSequence, Long taskResultMtsn, long attachGrpTaskResult, String isTaskResultTextRevised, String header) {
        this.tpsn = tpsn;
        this.businessUnit = businessUnit;
        this.parentTpsn = parentTpsn;
        this.sn = sn;
        this.moduleType = moduleType;
        this.taskCode = taskCode;
        this.taskDesc = taskDesc;
        this.taskPlanMtsn = taskPlanMtsn;
        this.attachGrpTaskPlan = attachGrpTaskPlan;
        this.isTaskPlanTextRevised = isTaskPlanTextRevised;
        this.assignTo = assignTo;
        this.daysRequired = daysRequired;
        this.dateActionDue = dateActionDue;
        this.dateExtended = dateExtended;
        this.extendedBy = extendedBy;
        this.dateVerified = dateVerified;
        this.verifiedBy = verifiedBy;
        this.nextEscDate = nextEscDate;
        this.lastEscLoginid = lastEscLoginid;
        this.revision = revision;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
        this.taskId = taskId;
        this.predecessorId = predecessorId;
        this.escsn = escsn;
        this.taskSequence = taskSequence;
        this.taskResultMtsn = taskResultMtsn;
        this.attachGrpTaskResult = attachGrpTaskResult;
        this.isTaskResultTextRevised = isTaskResultTextRevised;
        this.header = header;
        this.gTaskPlanId = new GTaskPlanId(tpsn, businessUnit);
    }

    public GTaskPlanId getgTaskPlanId() {
        return gTaskPlanId;
    }

    public void setgTaskPlanId(GTaskPlanId gTaskPlanId) {
        this.gTaskPlanId = gTaskPlanId;
        this.tpsn = this.gTaskPlanId.getTpsn();
        this.businessUnit = this.gTaskPlanId.getBusinessUnit();
    }

    public long getTpsn() {
        return tpsn;
    }

    public void setTpsn(long tpsn) {
        this.tpsn = tpsn;
        this.gTaskPlanId.setTpsn(tpsn);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.gTaskPlanId.setBusinessUnit(businessUnit);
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

    public String getTaskCompletion() {
        return taskCompletion;
    }

    public void setTaskCompletion(String taskCompletion) {
        this.taskCompletion = taskCompletion;
    }

    public String getReasonDateExtended() {
        return reasonDateExtended;
    }

    public void setReasonDateExtended(String reasonDateExtended) {
        this.reasonDateExtended = reasonDateExtended;
    }
}
