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

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author tab
 */
@Entity
@Table(name = "G_TASK_PLAN")
public class GTaskPlan extends DomainBase {
    @EmbeddedId
    private GTaskPlanId gTaskPlanId;
    @Transient
    private long tpsn;
    @Transient
    private String businessUnit;
    @Column(name = "PARENT_TPSN", nullable = false)
    private long parentTpsn;
    @Column(name = "SN", nullable = false)
    private long sn;
    @Column(name = "MODULE_TYPE", length = 4)
    private String moduleType;
    @Column(name = "TASK_CODE", length = 10)
    private String taskCode;
    @Column(name = "TASK_DESC", length = 50)
    private String taskDesc;
    @Column(name = "TASK_PLAN_MTSN")
    private Long taskPlanMtsn;
    @Column(name = "ATTACH_GRP_TASK_PLAN", nullable = false)
    private long attachGrpTaskPlan;
    @Column(name = "IS_TASK_PLAN_TEXT_REVISED", length = 1)
    private String isTaskPlanTextRevised;
    @Column(name = "ASSIGN_TO", length = 8)
    private String assignTo;
    @Column(name = "DAYS_REQUIRED")
    private Long daysRequired;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_ACTION_DUE", length = 7)
    private Date dateActionDue;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_EXTENDED", length = 7)
    private Date dateExtended;
    @Column(name = "EXTENDED_BY", length = 8)
    private String extendedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_VERIFIED", length = 7)
    private Date dateVerified;
    @Column(name = "VERIFIED_BY", length = 8)
    private String verifiedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "NEXT_ESC_DATE", length = 7)
    private Date nextEscDate;
    @Column(name = "LAST_ESC_LOGINID", length = 8)
    private String lastEscLoginid;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "TASK_ID")
    private Long taskId;
    @Column(name = "PREDECESSOR_ID")
    private Long predecessorId;
    @Column(name = "ESCSN")
    private Long escsn;
    @Column(name = "TASK_SEQUENCE")
    private Long taskSequence;
    @Column(name = "TASK_RESULT_MTSN")
    private Long taskResultMtsn;
    @Column(name = "ATTACH_GRP_TASK_RESULT", nullable = false)
    private long attachGrpTaskResult;
    @Column(name = "IS_TASK_RESULT_TEXT_REVISED", length = 1)
    private String isTaskResultTextRevised;
    @Column(name = "HEADER", length = 1)
    private String header;
    @Column(name = "REASON_DATE_EXTENDED", length = 255)
    private String reasonDateExtended;
    //nonDB
    @Transient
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