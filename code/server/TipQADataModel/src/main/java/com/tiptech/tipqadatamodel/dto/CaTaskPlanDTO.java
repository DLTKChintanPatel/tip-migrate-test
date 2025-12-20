// LINT_TAG 5586A87EB6D9F75E44D746FBC929188A8E21FC8384F5502616EEEDCEFC58CD59
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class CaTaskPlanDTO {
    
    private boolean isTaskCompleting;
    private boolean isTaskReopening;
    private boolean isExistInDb;
    //This index has nothing to do with row order in grid
    private int index;
    private long caTaskPlanPk;
    private long tpsn;
    private long parentTpsn;
    private long casn;
    private String caLetter;
    private String businessUnit;
    private String correctCode;
    private String correctLongDesc;
    private Long taskPlanMtsn;
    private long attachGrpTaskPlan;
    private String isTaskPlanTextRevised;
    private String correctOrPrevent;
    private String assignTo;
    private Short daysRequired;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateActionDue;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateExtended;
    private String extendedBy;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateVerified;
    private String verifiedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private String lastEscLoginid;
    private long revision;
    private String whoModified;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private Long taskId;
    private Long predecessorId;
    private Long caLetterOrd;
    private Long followupMtsn;
    private long attachGrpFollowup;
    private String isFollowupTextRevised;
    private Long escsn;
    private Long taskSequence;
    private String followupText;
    private String taskPlanText;
    private String reasonDateExtended;

    // Default constructor
    public CaTaskPlanDTO() {
    }

    // Parameterized constructor for creating task plan from template
    public CaTaskPlanDTO(int index, long caTaskPlanPk, long tpsn, long parentTpsn, long casn, String caLetter,
                         String businessUnit, String correctCode, String correctLongDesc,
                         Long taskPlanMtsn, long attachGrpTaskPlan, String isTaskPlanTextRevised,
                         String correctOrPrevent, String assignTo, Short daysRequired,
                         Date dateActionDue, Date dateExtended, String extendedBy,
                         Date dateVerified, String verifiedBy, Date nextEscDate,
                         String lastEscLoginid, long revision, String whoModified,
                         Date dateModified, Long taskId, Long predecessorId, Long caLetterOrd,
                         Long followupMtsn, long attachGrpFollowup, String isFollowupTextRevised,
                         Long escsn, Long taskSequence, String followupText, String taskPlanText,
                         String reasonDateExtended) {
        this.index = index;
        this.caTaskPlanPk = caTaskPlanPk;
        this.tpsn = tpsn;
        this.parentTpsn = parentTpsn;
        this.casn = casn;
        this.caLetter = caLetter;
        this.businessUnit = businessUnit;
        this.correctCode = correctCode;
        this.correctLongDesc = correctLongDesc;
        this.taskPlanMtsn = taskPlanMtsn;
        this.attachGrpTaskPlan = attachGrpTaskPlan;
        this.isTaskPlanTextRevised = isTaskPlanTextRevised;
        this.correctOrPrevent = correctOrPrevent;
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
        this.caLetterOrd = caLetterOrd;
        this.followupMtsn = followupMtsn;
        this.attachGrpFollowup = attachGrpFollowup;
        this.isFollowupTextRevised = isFollowupTextRevised;
        this.escsn = escsn;
        this.taskSequence = taskSequence;
        this.followupText = followupText;
        this.taskPlanText = taskPlanText;
        this.reasonDateExtended = reasonDateExtended;
    }

    public int getIndex() {
        return index;
    }

    public void setIndex(int index) {
        this.index = index;
    }

    public long getCaTaskPlanPk() {
        return caTaskPlanPk;
    }

    public void setCaTaskPlanPk(long caTaskPlanPk) {
        this.caTaskPlanPk = caTaskPlanPk;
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

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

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

    public String getCorrectOrPrevent() {
        return correctOrPrevent;
    }

    public void setCorrectOrPrevent(String correctOrPrevent) {
        this.correctOrPrevent = correctOrPrevent;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
    }

    public Short getDaysRequired() {
        return daysRequired;
    }

    public void setDaysRequired(Short daysRequired) {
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

    public Long getCaLetterOrd() {
        return caLetterOrd;
    }

    public void setCaLetterOrd(Long caLetterOrd) {
        this.caLetterOrd = caLetterOrd;
    }

    public Long getFollowupMtsn() {
        return followupMtsn;
    }

    public void setFollowupMtsn(Long followupMtsn) {
        this.followupMtsn = followupMtsn;
    }

    public long getAttachGrpFollowup() {
        return attachGrpFollowup;
    }

    public void setAttachGrpFollowup(long attachGrpFollowup) {
        this.attachGrpFollowup = attachGrpFollowup;
    }

    public String getIsFollowupTextRevised() {
        return isFollowupTextRevised;
    }

    public void setIsFollowupTextRevised(String isFollowupTextRevised) {
        this.isFollowupTextRevised = isFollowupTextRevised;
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

    public String getFollowupText() {
        return followupText;
    }

    public void setFollowupText(String followupText) {
        this.followupText = followupText;
    }

    public boolean isIsTaskCompleting() {
        return isTaskCompleting;
    }

    public void setIsTaskCompleting(boolean isTaskCompleting) {
        this.isTaskCompleting = isTaskCompleting;
    }

    public boolean isIsTaskReopening() {
        return isTaskReopening;
    }

    public void setIsTaskReopening(boolean isTaskReopening) {
        this.isTaskReopening = isTaskReopening;
    }

    public boolean isIsExistInDb() {
        return isExistInDb;
    }

    public void setIsExistInDb(boolean isExistInDb) {
        this.isExistInDb = isExistInDb;
    }

    public String getTaskPlanText() {
        return taskPlanText;
    }

    public void setTaskPlanText(String taskPlanText) {
        this.taskPlanText = taskPlanText;
    }

    public String getReasonDateExtended() {
        return reasonDateExtended;
    }

    public void setReasonDateExtended(String reasonDateExtended) {
        this.reasonDateExtended = reasonDateExtended;
    }

    @Override
    public String toString() {
        return "CaTaskPlanDTO{" + "isTaskCompleting=" + isTaskCompleting + ", isTaskReopening=" + isTaskReopening + ", isExistInDb=" + isExistInDb + ", index=" + index + ", tpsn=" + tpsn + ", parentTpsn=" + parentTpsn + ", casn=" + casn + ", caLetter=" + caLetter + ", businessUnit=" + businessUnit + ", correctCode=" + correctCode + ", correctLongDesc=" + correctLongDesc + ", taskPlanMtsn=" + taskPlanMtsn + ", attachGrpTaskPlan=" + attachGrpTaskPlan + ", isTaskPlanTextRevised=" + isTaskPlanTextRevised + ", correctOrPrevent=" + correctOrPrevent + ", assignTo=" + assignTo + ", daysRequired=" + daysRequired + ", dateActionDue=" + dateActionDue + ", dateExtended=" + dateExtended + ", extendedBy=" + extendedBy + ", dateVerified=" + dateVerified + ", verifiedBy=" + verifiedBy + ", nextEscDate=" + nextEscDate + ", lastEscLoginid=" + lastEscLoginid + ", revision=" + revision + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", taskId=" + taskId + ", predecessorId=" + predecessorId + ", caLetterOrd=" + caLetterOrd + ", followupMtsn=" + followupMtsn + ", attachGrpFollowup=" + attachGrpFollowup + ", isFollowupTextRevised=" + isFollowupTextRevised + ", escsn=" + escsn + ", taskSequence=" + taskSequence + ", followupText=" + followupText + ", taskPlanText=" + taskPlanText + '}';
    }
    
    
    
}
