// LINT_TAG 6613DA2279069B2C811678F38CB676A67D34A03B80D0D4C9FC6810BC52AA51AF
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;


import java.math.BigDecimal;

public class RskTaskPlanHist extends DomainBase {
    private long rskTaskPlanPk;
    private long rskTaskPlanHistPk;
    private long tpsn;
    //    private long parentTpsn;
    private long rsksn;
    private String businessUnit;
    private String item;
    private String functions;
    private String requirements;
    private String failureMode;
    private String effects;
    private Long severity;
    private String klass;
    private String causes;
    private String preventionControl;
    private Long occurrence;
    private String detectionControl;
    private Long detection;
    private String caRequired;
    private String canumber;
    private Long rpn;
    private String action;
    private Long reEvalSeverity;
    private Long reEvalOccurrence;
    private Long reEvalDetection;
    private Long reEvalRpn;
    private String taskComplete;
    private Date dateCompleted;
    private String completedBy;
    private long revision;
    private String whoModified;
    private Date dateModified;
    private String assignTo;
    private Date dateActionDue;
    private Date dateExtended;
    private String extendedBy;
    private Date nextEscDate;
    private Date lastEscDate;
    private String lastEscLoginid;
    //    private long daysRequired;
    private Long taskSequence;
    private Long escsn;

    public long getRskTaskPlanPk() {
        return rskTaskPlanPk;
    }

    public void setRskTaskPlanPk(long rskTaskPlanPk) {
        this.rskTaskPlanPk = rskTaskPlanPk;
    }

    public long getRskTaskPlanHistPk() {
        return rskTaskPlanHistPk;
    }

    public void setRskTaskPlanHistPk(long rskTaskPlanHistPk) {
        this.rskTaskPlanHistPk = rskTaskPlanHistPk;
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

    public String getFunctions() {
        return functions;
    }

    public void setFunctions(String functions) {
        this.functions = functions;
    }

    public String getRequirements() {
        return requirements;
    }

    public void setRequirements(String requirements) {
        this.requirements = requirements;
    }

    public String getFailureMode() {
        return failureMode;
    }

    public void setFailureMode(String failureMode) {
        this.failureMode = failureMode;
    }

    public String getEffects() {
        return effects;
    }

    public void setEffects(String effects) {
        this.effects = effects;
    }

    public Long getSeverity() {
        return severity;
    }

    public void setSeverity(Long severity) {
        this.severity = severity;
    }

    public String getKlass() {
        return klass;
    }

    public void setKlass(String klass) {
        this.klass = klass;
    }

    public String getCauses() {
        return causes;
    }

    public void setCauses(String causes) {
        this.causes = causes;
    }

    public String getPreventionControl() {
        return preventionControl;
    }

    public void setPreventionControl(String preventionControl) {
        this.preventionControl = preventionControl;
    }

    public Long getOccurrence() {
        return occurrence;
    }

    public void setOccurrence(Long occurrence) {
        this.occurrence = occurrence;
    }

    public String getDetectionControl() {
        return detectionControl;
    }

    public void setDetectionControl(String detectionControl) {
        this.detectionControl = detectionControl;
    }

    public Long getDetection() {
        return detection;
    }

    public void setDetection(Long detection) {
        this.detection = detection;
    }

    public String getCaRequired() {
        return caRequired;
    }

    public void setCaRequired(String caRequired) {
        this.caRequired = caRequired;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public Long getRpn() {
        return rpn;
    }

    public void setRpn(Long rpn) {
        this.rpn = rpn;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public Long getReEvalSeverity() {
        return reEvalSeverity;
    }

    public void setReEvalSeverity(Long reEvalSeverity) {
        this.reEvalSeverity = reEvalSeverity;
    }

    public Long getReEvalOccurrence() {
        return reEvalOccurrence;
    }

    public void setReEvalOccurrence(Long reEvalOccurrence) {
        this.reEvalOccurrence = reEvalOccurrence;
    }

    public Long getReEvalDetection() {
        return reEvalDetection;
    }

    public void setReEvalDetection(Long reEvalDetection) {
        this.reEvalDetection = reEvalDetection;
    }

    public Long getReEvalRpn() {
        return reEvalRpn;
    }

    public void setReEvalRpn(Long reEvalRpn) {
        this.reEvalRpn = reEvalRpn;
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

    public Date getLastEscDate() {
        return lastEscDate;
    }

    public void setLastEscDate(Date lastEscDate) {
        this.lastEscDate = lastEscDate;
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

    public Long getEscsn() {
        return escsn;
    }

    public void setEscsn(Long escsn) {
        this.escsn = escsn;
    }
}