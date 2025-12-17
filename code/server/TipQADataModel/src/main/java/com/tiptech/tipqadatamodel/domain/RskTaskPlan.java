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

@JsonIgnoreProperties(ignoreUnknown = true)
public class RskTaskPlan extends DomainBase {
    private long rskTaskPlanPk;
    private long tpsn;
    private long rsksn;
    private String businessUnit;
    private String item;
    private String risk;
    private String ptAreasOfImp;
    private String severity;
    private String likelihood;
    private String riskImpact;
    private Long riskRatio;
    private String caRequired;
    private String caNumber;
    private String action;
    private String reEvalSeverity;
    private String reEvalLikelihood;
    private String reEvalRiskImpact;
    private Long reEvalRiskRatio;
    private String taskComplete;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateCompleted;
    private String completedBy;
    private long revision;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String assignTo;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateActionDue;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateExtended;
    private String extendedBy;
    private Date nextEscDate;
    private String lastEscLoginid;
    private Date lastEscDate;
    private Long taskSequence;
    private Long escsn;
    private String owner;
    private Long taskPlanMtsn;
    private String isTaskPlanTextRevised;
    private String reEvalRequired;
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