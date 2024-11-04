// LINT_TAG 6613DA2279069B2C811678F38CB676A67D34A03B80D0D4C9FC6810BC52AA51AF
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class ApqTaskPlanHist extends DomainBase {
    private long tpsn;
    private long parentTpsn;
    private long apqsn;
    private String businessUnit;
    private String taskCode;
    private String taskDesc;
    private Long taskPlanMtsn;
    private long attachGrpTaskPlan;
    private String isTaskPlanTextRevised;
    private String taskComplete;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateCompleted;
    private String completedBy;
    private String inspectComplete;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateInspected;
    private String inspectedBy;
    private long revision;
    private String whoModified;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateModified;
    private Long taskId;
    private Long predecessorId;
    private String assignTo;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateActionDue;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateExtended;
    private String extendedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date nextEscDate;
    private String lastEscLoginid;
    private Long taskSequence;
    private Long resultMtsn;
    private long attachGrpResult;
    private String isResultTextRevised;
    private Long escsn;
    private String isHeader;
    private BigDecimal percentComplete;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date scheduledStartDate;
    private String riskAssessmentLevel;
    private BigDecimal occurrence;
    private BigDecimal organization;
    private BigDecimal effectiveness;
    private long daysRequired;
    private String riskDesc;
    private String riskMitigations;
    private long apqTaskPlanPk;
    private long apqTaskPlanHistPk;
    private String scheduleStatus;
    private String riskAssessmentReq;

    private String approvalRequired;
    private String approvedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateApproved;
    private String reasonDateExtended;

    public String getRiskAssessmentReq() {
        return riskAssessmentReq;
    }

    public void setRiskAssessmentReq(String riskAssessmentReq) {
        this.riskAssessmentReq = riskAssessmentReq;
    }

    public long getTpsn() {
        return tpsn;
    }

    public void setTpsn(long tpsn) {
        this.tpsn = tpsn;
    }

    public long getParentTpsn() {
        return parentTpsn;
    }

    public void setParentTpsn(long parentTpsn) {
        this.parentTpsn = parentTpsn;
    }

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getInspectComplete() {
        return inspectComplete;
    }

    public void setInspectComplete(String inspectComplete) {
        this.inspectComplete = inspectComplete;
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

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public Long getResultMtsn() {
        return resultMtsn;
    }

    public void setResultMtsn(Long resultMtsn) {
        this.resultMtsn = resultMtsn;
    }

    public long getAttachGrpResult() {
        return attachGrpResult;
    }

    public void setAttachGrpResult(long attachGrpResult) {
        this.attachGrpResult = attachGrpResult;
    }

    public String getIsResultTextRevised() {
        return isResultTextRevised;
    }

    public void setIsResultTextRevised(String isResultTextRevised) {
        this.isResultTextRevised = isResultTextRevised;
    }

    public Long getEscsn() {
        return escsn;
    }

    public void setEscsn(Long escsn) {
        this.escsn = escsn;
    }

    public String getIsHeader() {
        return isHeader;
    }

    public void setIsHeader(String isHeader) {
        this.isHeader = isHeader;
    }

    public BigDecimal getPercentComplete() {
        return percentComplete;
    }

    public void setPercentComplete(BigDecimal percentComplete) {
        this.percentComplete = percentComplete;
    }

    public Date getScheduledStartDate() {
        return scheduledStartDate;
    }

    public void setScheduledStartDate(Date scheduledStartDate) {
        this.scheduledStartDate = scheduledStartDate;
    }

    public String getRiskAssessmentLevel() {
        return riskAssessmentLevel;
    }

    public void setRiskAssessmentLevel(String riskAssessmentLevel) {
        this.riskAssessmentLevel = riskAssessmentLevel;
    }

    public BigDecimal getOccurrence() {
        return occurrence;
    }

    public void setOccurrence(BigDecimal occurrence) {
        this.occurrence = occurrence;
    }

    public BigDecimal getOrganization() {
        return organization;
    }

    public void setOrganization(BigDecimal organization) {
        this.organization = organization;
    }

    public BigDecimal getEffectiveness() {
        return effectiveness;
    }

    public void setEffectiveness(BigDecimal effectiveness) {
        this.effectiveness = effectiveness;
    }

    public long getDaysRequired() {
        return daysRequired;
    }

    public void setDaysRequired(long daysRequired) {
        this.daysRequired = daysRequired;
    }

    public String getRiskDesc() {
        return riskDesc;
    }

    public void setRiskDesc(String riskDesc) {
        this.riskDesc = riskDesc;
    }

    public String getRiskMitigations() {
        return riskMitigations;
    }

    public void setRiskMitigations(String riskMitigations) {
        this.riskMitigations = riskMitigations;
    }

    public long getApqTaskPlanPk() {
        return apqTaskPlanPk;
    }

    public void setApqTaskPlanPk(long apqTaskPlanPk) {
        this.apqTaskPlanPk = apqTaskPlanPk;
    }

    public long getApqTaskPlanHistPk() {
        return apqTaskPlanHistPk;
    }

    public void setApqTaskPlanHistPk(long apqTaskPlanHistPk) {
        this.apqTaskPlanHistPk = apqTaskPlanHistPk;
    }

    public String getScheduleStatus() {
        return scheduleStatus;
    }

    public void setScheduleStatus(String scheduleStatus) {
        this.scheduleStatus = scheduleStatus;
    }

    public String getApprovalRequired() {
        return approvalRequired;
    }

    public void setApprovalRequired(String approvalRequired) {
        this.approvalRequired = approvalRequired;
    }

    public String getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(String approvedBy) {
        this.approvedBy = approvedBy;
    }

    public Date getDateApproved() {
        return dateApproved;
    }

    public void setDateApproved(Date dateApproved) {
        this.dateApproved = dateApproved;
    }

    public String getReasonDateExtended() {
        return reasonDateExtended;
    }

    public void setReasonDateExtended(String reasonDateExtended) {
        this.reasonDateExtended = reasonDateExtended;
    }
}