// LINT_TAG E93DB09A403CA649967CFBE15ED2D8BBCC622045EA32CF033E21D9D56D66953D
package com.tiptech.tipqadatamodel.domain;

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

@Entity
@Table(name = "FME_TASK_PLAN_HIST")
public class FmeTaskPlanHist extends DomainBase {

    @Column(name = "FME_TASK_PLAN_PK", nullable = false)
    private long fmeTaskPlanPk;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "FME_TASK_PLAN_HIST_PK")
    private long fmeTaskPlanHistPk;
    @Column(name = "TPSN", nullable = false)
    private long tpsn;
//    private long parentTpsn;
    @Column(name = "FMESN", nullable = false)
    private long fmesn;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ITEM", length = 255)
    private String item;
    @Column(name = "FUNCTIONS", length = 255)
    private String functions;
    @Column(name = "REQUIREMENTS", length = 255)
    private String requirements;
    @Column(name = "FAILURE_MODE", length = 255)
    private String failureMode;
    @Column(name = "EFFECTS", length = 255)
    private String effects;
    @Column(name = "SEVERITY")
    private Long severity;
    @Column(name = "CLASS", length = 1)
    private String klass;
    @Column(name = "CAUSES", length = 255)
    private String causes;
    @Column(name = "PREVENTION_CONTROL", length = 255)
    private String preventionControl;
    @Column(name = "OCCURRENCE")
    private Long occurrence;
    @Column(name = "DETECTION_CONTROL", length = 255)
    private String detectionControl;
    @Column(name = "DETECTION")
    private Long detection;
    @Column(name = "CA_REQUIRED", nullable = false, length = 1)
    private String caRequired;
    @Column(name = "CANUMBER", length = 10)
    private String canumber;
    @Column(name = "RPN")
    private Long rpn;
    @Column(name = "ACTION", length = 255)
    private String action;
    @Column(name = "RE_EVAL_SEVERITY")
    private Long reEvalSeverity;
    @Column(name = "RE_EVAL_OCCURRENCE")
    private Long reEvalOccurrence;
    @Column(name = "RE_EVAL_DETECTION")
    private Long reEvalDetection;
    @Column(name = "RE_EVAL_RPN")
    private Long reEvalRpn;
    @Column(name = "TASK_COMPLETE", nullable = false, length = 1)
    private String taskComplete;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_COMPLETED", length = 7)
    private Date dateCompleted;
    @Column(name = "COMPLETED_BY", length = 8)
    private String completedBy;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "ASSIGN_TO", length = 8)
    private String assignTo;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "DATE_ACTION_DUE", length = 7)
    private Date dateActionDue;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "DATE_EXTENDED", length = 7)
    private Date dateExtended;
    @Column(name = "EXTENDED_BY", length = 8)
    private String extendedBy;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "NEXT_ESC_DATE", length = 7)
    private Date nextEscDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @Column(name = "LAST_ESC_DATE", length = 7)
    private Date lastEscDate;
    @Column(name = "LAST_ESC_LOGINID", length = 8)
    private String lastEscLoginid;
//    private long daysRequired;
    @Column(name = "TASK_SEQUENCE")
    private Long taskSequence;
    @Column(name = "ESCSN")
    private Long escsn;
    @Column(name = "REASON_DATE_EXTENDED", length = 255)
    private String reasonDateExtended;
    @Column(name = "OPERATION", length = 255)
    private String operation;
    @Column(name = "STEP", length = 255)
    private String step;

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

    public String getLastEscLoginid() {
        return lastEscLoginid;
    }

    public void setLastEscLoginid(String lastEscLoginid) {
        this.lastEscLoginid = lastEscLoginid;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public String getExtendedBy() {
        return extendedBy;
    }

    public void setExtendedBy(String extendedBy) {
        this.extendedBy = extendedBy;
    }

    public Date getDateExtended() {
        return dateExtended;
    }

    public void setDateExtended(Date dateExtended) {
        this.dateExtended = dateExtended;
    }

    public Date getDateActionDue() {
        return dateActionDue;
    }

    public void setDateActionDue(Date dateActionDue) {
        this.dateActionDue = dateActionDue;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getTaskComplete() {
        return taskComplete;
    }

    public void setTaskComplete(String taskComplete) {
        this.taskComplete = taskComplete;
    }

    public Long getReEvalRpn() {
        return reEvalRpn;
    }

    public void setReEvalRpn(Long reEvalRpn) {
        this.reEvalRpn = reEvalRpn;
    }

    public Long getReEvalDetection() {
        return reEvalDetection;
    }

    public void setReEvalDetection(Long reEvalDetection) {
        this.reEvalDetection = reEvalDetection;
    }

    public Long getReEvalOccurrence() {
        return reEvalOccurrence;
    }

    public void setReEvalOccurrence(Long reEvalOccurrence) {
        this.reEvalOccurrence = reEvalOccurrence;
    }

    public Long getReEvalSeverity() {
        return reEvalSeverity;
    }

    public void setReEvalSeverity(Long reEvalSeverity) {
        this.reEvalSeverity = reEvalSeverity;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public Long getRpn() {
        return rpn;
    }

    public void setRpn(Long rpn) {
        this.rpn = rpn;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaRequired() {
        return caRequired;
    }

    public void setCaRequired(String caRequired) {
        this.caRequired = caRequired;
    }

    public Long getDetection() {
        return detection;
    }

    public void setDetection(Long detection) {
        this.detection = detection;
    }

    public String getDetectionControl() {
        return detectionControl;
    }

    public void setDetectionControl(String detectionControl) {
        this.detectionControl = detectionControl;
    }

    public Long getOccurrence() {
        return occurrence;
    }

    public void setOccurrence(Long occurrence) {
        this.occurrence = occurrence;
    }

    public String getPreventionControl() {
        return preventionControl;
    }

    public void setPreventionControl(String preventionControl) {
        this.preventionControl = preventionControl;
    }

    public String getCauses() {
        return causes;
    }

    public void setCauses(String causes) {
        this.causes = causes;
    }

    public String getKlass() {
        return klass;
    }

    public void setKlass(String klass) {
        this.klass = klass;
    }

    public Long getSeverity() {
        return severity;
    }

    public void setSeverity(Long severity) {
        this.severity = severity;
    }

    public String getEffects() {
        return effects;
    }

    public void setEffects(String effects) {
        this.effects = effects;
    }

    public String getFailureMode() {
        return failureMode;
    }

    public void setFailureMode(String failureMode) {
        this.failureMode = failureMode;
    }

    public String getRequirements() {
        return requirements;
    }

    public void setRequirements(String requirements) {
        this.requirements = requirements;
    }

    public String getFunctions() {
        return functions;
    }

    public void setFunctions(String functions) {
        this.functions = functions;
    }

    public String getItem() {
        return item;
    }

    public void setItem(String item) {
        this.item = item;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

//    public long getParentTpsn() {
//        return parentTpsn;
//    }
//
//    public void setParentTpsn(long parentTpsn) {
//        this.parentTpsn = parentTpsn;
//    }

    public long getTpsn() {
        return tpsn;
    }

    public void setTpsn(long tpsn) {
        this.tpsn = tpsn;
    }

    public long getFmeTaskPlanPk() {
        return fmeTaskPlanPk;
    }

    public void setFmeTaskPlanPk(long fmeTaskPlanPk) {
        this.fmeTaskPlanPk = fmeTaskPlanPk;
    }

    public long getFmeTaskPlanHistPk() {
        return fmeTaskPlanHistPk;
    }

    public void setFmeTaskPlanHistPk(long fmeTaskPlanHistPk) {
        this.fmeTaskPlanHistPk = fmeTaskPlanHistPk;
    }

//    public long getDaysRequired() {
//        return daysRequired;
//    }
//
//    public void setDaysRequired(long daysRequired) {
//        this.daysRequired = daysRequired;
//    }

    public Date getLastEscDate() {
        return lastEscDate;
    }

    public void setLastEscDate(Date lastEscDate) {
        this.lastEscDate = lastEscDate;
    }

    public String getReasonDateExtended() {
        return reasonDateExtended;
    }

    public void setReasonDateExtended(String reasonDateExtended) {
        this.reasonDateExtended = reasonDateExtended;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getStep() {
        return step;
    }

    public void setStep(String step) {
        this.step = step;
    }
}