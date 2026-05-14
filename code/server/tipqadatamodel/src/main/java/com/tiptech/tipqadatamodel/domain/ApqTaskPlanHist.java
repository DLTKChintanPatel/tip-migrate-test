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

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "APQ_TASK_PLAN_HIST")
public class ApqTaskPlanHist extends DomainBase {
    @Column(name = "TPSN", nullable = false)
    private long tpsn;
    @Column(name = "PARENT_TPSN", nullable = false)
    private long parentTpsn;
    @Column(name = "APQSN", nullable = false)
    private long apqsn;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "TASK_CODE", length = 10)
    private String taskCode;
    @Column(name = "TASK_DESC", length = 50)
    private String taskDesc;
    @Column(name = "TASK_PLAN_MTSN")
    private Long taskPlanMtsn;
    @Column(name = "ATTACH_GRP_TASK_PLAN", nullable = false)
    private long attachGrpTaskPlan;
    @Column(name = "IS_TASK_PLAN_TEXT_REVISED", nullable = false, length = 1)
    private String isTaskPlanTextRevised;
    @Column(name = "TASK_COMPLETE", nullable = false, length = 1)
    private String taskComplete;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_COMPLETED", length = 7)
    private Date dateCompleted;
    @Column(name = "COMPLETED_BY", length = 8)
    private String completedBy;
    @Column(name = "INSPECT_COMPLETE", nullable = false, length = 1)
    private String inspectComplete;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_INSPECTED", length = 7)
    private Date dateInspected;
    @Column(name = "INSPECTED_BY", length = 8)
    private String inspectedBy;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "TASK_ID")
    private Long taskId;
    @Column(name = "PREDECESSOR_ID")
    private Long predecessorId;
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
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    @Column(name = "NEXT_ESC_DATE", length = 7)
    private Date nextEscDate;
    @Column(name = "LAST_ESC_LOGINID", length = 8)
    private String lastEscLoginid;
    @Column(name = "TASK_SEQUENCE")
    private Long taskSequence;
    @Column(name = "RESULT_MTSN")
    private Long resultMtsn;
    @Column(name = "ATTACH_GRP_RESULT", nullable = false)
    private long attachGrpResult;
    @Column(name = "IS_RESULT_TEXT_REVISED", nullable = false, length = 1)
    private String isResultTextRevised;
    @Column(name = "ESCSN")
    private Long escsn;
    @Column(name = "IS_HEADER", nullable = false, length = 1)
    private String isHeader;
    @Column(name = "PERCENT_COMPLETE")
    private BigDecimal percentComplete;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    @Column(name = "SCHEDULED_START_DATE", length = 7)
    private Date scheduledStartDate;
    @Column(name = "RISK_ASSESSMENT_LEVEL", length = 20)
    private String riskAssessmentLevel;
    @Column(name = "OCCURRENCE")
    private BigDecimal occurrence;
    @Column(name = "ORGANIZATION")
    private BigDecimal organization;
    @Column(name = "EFFECTIVENESS")
    private BigDecimal effectiveness;
    @Column(name = "DAYS_REQUIRED")
    private long daysRequired;
    @Column(name = "RISK_DESC", length = 60)
    private String riskDesc;
    @Column(name = "RISK_MITIGATIONS", length = 60)
    private String riskMitigations;
    @Column(name = "APQ_TASK_PLAN_PK", nullable = false)
    private long apqTaskPlanPk;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)

    @Column(name = "APQ_TASK_PLAN_HIST_PK")
    private long apqTaskPlanHistPk;
    @Column(name = "SCHEDULE_STATUS", length = 8)
    private String scheduleStatus;
    @Column(name = "RISK_ASSESSMENT_REQ", nullable = false, length = 1)
    private String riskAssessmentReq;

    @Column(name = "APPROVAL_REQUIRED", nullable = false, length = 1)
    private String approvalRequired;
    @Column(name = "APPROVED_BY", length = 8)
    private String approvedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_APPROVED", length = 7)
    private Date dateApproved;
    @Column(name = "REASON_DATE_EXTENDED", length = 255)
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