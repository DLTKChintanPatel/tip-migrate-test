// LINT_TAG AA528607AA665057F961408FE962D264731038AF688AA7B4B1237C87374B73F3
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@JsonIgnoreProperties(ignoreUnknown = true)
@Entity
@Table(name = "RSK_TASK_PLAN")
public class RskTaskPlan extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RSK_TASK_PLAN_PK")
    private long rskTaskPlanPk;
    @Column(name = "TPSN", nullable = false)
    private long tpsn;
    @Column(name = "RSKSN", nullable = false)
    private long rsksn;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ITEM", length = 255)
    private String item;
    @Column(name = "RISK", length = 30)
    private String risk;
    @Column(name = "PT_AREAS_OF_IMP", length = 50)
    private String ptAreasOfImp;
    @Column(name = "SEVERITY", length = 25)
    private String severity;
    @Column(name = "LIKELIHOOD", length = 25)
    private String likelihood;
    @Column(name = "RISK_IMPACT", length = 25)
    private String riskImpact;
    @Column(name = "RISK_RATIO")
    private Long riskRatio;
    @Column(name = "CA_REQUIRED", nullable = false, length = 1)
    private String caRequired;
    @Column(name = "CANUMBER", length = 10)
    private String caNumber;
    @Column(name = "ACTION", length = 255)
    private String action;
    @Column(name = "RE_EVAL_SEVERITY", length = 25)
    private String reEvalSeverity;
    @Column(name = "RE_EVAL_LIKELIHOOD", length = 25)
    private String reEvalLikelihood;
    @Column(name = "RE_EVAL_RISK_IMPACT", length = 25)
    private String reEvalRiskImpact;
    @Column(name = "RE_EVAL_RISK_RATIO")
    private Long reEvalRiskRatio;
    @Column(name = "TASK_COMPLETE", nullable = false, length = 1)
    private String taskComplete;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_COMPLETED", length = 7)
    private Date dateCompleted;
    @Column(name = "COMPLETED_BY", length = 8)
    private String completedBy;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "ASSIGN_TO", length = 8)
    private String assignTo;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    @Column(name = "DATE_ACTION_DUE", length = 7)
    private Date dateActionDue;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    @Column(name = "DATE_EXTENDED", length = 7)
    private Date dateExtended;
    @Column(name = "EXTENDED_BY", length = 8)
    private String extendedBy;
    @Column(name = "NEXT_ESC_DATE", length = 7)
    private Date nextEscDate;
    @Column(name = "LAST_ESC_LOGINID", length = 8)
    private String lastEscLoginid;
    @Column(name = "LAST_ESC_DATE", length = 7)
    private Date lastEscDate;
    @Column(name = "TASK_SEQUENCE")
    private Long taskSequence;
    @Column(name = "ESCSN")
    private Long escsn;
    @Column(name = "OWNER", length = 8)
    private String owner;
    @Column(name = "TASK_PLAN_MTSN")
    private Long taskPlanMtsn;
    @Transient
    private String isTaskPlanTextRevised;
    @Column(name = "RE_EVAL_REQUIRED", nullable = false, length = 1)
    private String reEvalRequired;
    @Column(name = "REASON_DATE_EXTENDED", length = 255)
    private String reasonDateExtended;

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public long getRskTaskPlanPk() {
        return rskTaskPlanPk;
    }

    public void setRskTaskPlanPk(long rskTaskPlanPk) {
        this.rskTaskPlanPk = rskTaskPlanPk;
    }

    public long getTpsn() {
        return tpsn;
    }

    public void setTpsn(long tpsn) {
        this.tpsn = tpsn;
    }

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getItem() {
        return item;
    }

    public void setItem(String item) {
        this.item = item;
    }

    public String getRisk() {
        return risk;
    }

    public void setRisk(String risk) {
        this.risk = risk;
    }

    public String getPtAreasOfImp() {
        return ptAreasOfImp;
    }

    public void setPtAreasOfImp(String ptAreasOfImp) {
        this.ptAreasOfImp = ptAreasOfImp;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public String getLikelihood() {
        return likelihood;
    }

    public void setLikelihood(String likelihood) {
        this.likelihood = likelihood;
    }

    public String getRiskImpact() {
        return riskImpact;
    }

    public void setRiskImpact(String riskImpact) {
        this.riskImpact = riskImpact;
    }

    public Long getRiskRatio() {
        return riskRatio;
    }

    public void setRiskRatio(Long riskRatio) {
        this.riskRatio = riskRatio;
    }

    public String getCaRequired() {
        return caRequired;
    }

    public void setCaRequired(String caRequired) {
        this.caRequired = caRequired;
    }

    public String getCaNumber() {
        return caNumber;
    }

    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getReEvalSeverity() {
        return reEvalSeverity;
    }

    public void setReEvalSeverity(String reEvalSeverity) {
        this.reEvalSeverity = reEvalSeverity;
    }

    public String getReEvalLikelihood() {
        return reEvalLikelihood;
    }

    public void setReEvalLikelihood(String reEvalLikelihood) {
        this.reEvalLikelihood = reEvalLikelihood;
    }

    public String getReEvalRiskImpact() {
        return reEvalRiskImpact;
    }

    public void setReEvalRiskImpact(String reEvalRiskImpact) {
        this.reEvalRiskImpact = reEvalRiskImpact;
    }

    public Long getReEvalRiskRatio() {
        return reEvalRiskRatio;
    }

    public void setReEvalRiskRatio(Long reEvalRiskRatio) {
        this.reEvalRiskRatio = reEvalRiskRatio;
    }

    public String getTaskComplete() {
        return taskComplete;
    }

    public void setTaskComplete(String taskComplete) {
        this.taskComplete = taskComplete;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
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

    public Date getLastEscDate() {
        return lastEscDate;
    }

    public void setLastEscDate(Date lastEscDate) {
        this.lastEscDate = lastEscDate;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public Long getEscsn() {
        return escsn;
    }

    public void setEscsn(Long escsn) {
        this.escsn = escsn;
    }

    public Long getTaskPlanMtsn() {
        return taskPlanMtsn;
    }

    public void setTaskPlanMtsn(Long taskPlanMtsn) {
        this.taskPlanMtsn = taskPlanMtsn;
    }

    public String getIsTaskPlanTextRevised() {
        return isTaskPlanTextRevised;
    }

    public void setIsTaskPlanTextRevised(String isTaskPlanTextRevised) {
        this.isTaskPlanTextRevised = isTaskPlanTextRevised;
    }

    public String getReEvalRequired() {
        return reEvalRequired;
    }

    public void setReEvalRequired(String reEvalRequired) {
        this.reEvalRequired = reEvalRequired;
    }

    public String   getReasonDateExtended() {
        return reasonDateExtended;
    }

    public void setReasonDateExtended(String reasonDateExtended) {
        this.reasonDateExtended = reasonDateExtended;
    }
}