// LINT_TAG 10032880DEEBA840614795330425A3BB910761FD3012E0D8AD428EBD6A8D9A52
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author Anand
 */
public class TmSchedulingDTO {
    
    //TmClassSchedule
    private long tmClassSchedulePk;
    private long classScheduleSn;
    private long trainingClassSn;
    private String personnelId;
    private Date dateAdded;
    private String scheduled;
    private String confirmed;
    private String attendance;
    private String reasonForAbsence;
    private Long csMtsn;
    private long attachmentGrp;
    private String businessUnit;
    private String reasonModified;
    private long revision;
    private String whoModified;
    private Date dateModified;
    private String testScore;
    private Date dateTested;
    private Date dateClassTaken;
    private String testResults;
    
    //TmPersonnel
    private String loginid;
    private String firstname;
    private String lastname;
    
    //TmPersonnelBum
    private String supervisor;
    
    //
    private Date dateSkillObtained;
    private Date dateSkillExpires;
    private Date dateExtended;

    private String memoText;

    public long getTmClassSchedulePk() {
        return tmClassSchedulePk;
    }

    public void setTmClassSchedulePk(long tmClassSchedulePk) {
        this.tmClassSchedulePk = tmClassSchedulePk;
    }

    public long getClassScheduleSn() {
        return classScheduleSn;
    }

    public void setClassScheduleSn(long classScheduleSn) {
        this.classScheduleSn = classScheduleSn;
    }

    public long getTrainingClassSn() {
        return trainingClassSn;
    }

    public void setTrainingClassSn(long trainingClassSn) {
        this.trainingClassSn = trainingClassSn;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public Date getDateAdded() {
        return dateAdded;
    }

    public void setDateAdded(Date dateAdded) {
        this.dateAdded = dateAdded;
    }

    public String getScheduled() {
        return scheduled;
    }

    public void setScheduled(String scheduled) {
        this.scheduled = scheduled;
    }

    public String getConfirmed() {
        return confirmed;
    }

    public void setConfirmed(String confirmed) {
        this.confirmed = confirmed;
    }

    public String getAttendance() {
        return attendance;
    }

    public void setAttendance(String attendance) {
        this.attendance = attendance;
    }

    public String getReasonForAbsence() {
        return reasonForAbsence;
    }

    public void setReasonForAbsence(String reasonForAbsence) {
        this.reasonForAbsence = reasonForAbsence;
    }

    public Long getCsMtsn() {
        return csMtsn;
    }

    public void setCsMtsn(Long csMtsn) {
        this.csMtsn = csMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getReasonModified() {
        return reasonModified;
    }

    public void setReasonModified(String reasonModified) {
        this.reasonModified = reasonModified;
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

    public String getTestScore() {
        return testScore;
    }

    public void setTestScore(String testScore) {
        this.testScore = testScore;
    }

    public Date getDateTested() {
        return dateTested;
    }

    public void setDateTested(Date dateTested) {
        this.dateTested = dateTested;
    }

    public Date getDateClassTaken() {
        return dateClassTaken;
    }

    public void setDateClassTaken(Date dateClassTaken) {
        this.dateClassTaken = dateClassTaken;
    }

    public String getTestResults() {
        return testResults;
    }

    public void setTestResults(String testResults) {
        this.testResults = testResults;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public Date getDateSkillObtained() {
        return dateSkillObtained;
    }

    public void setDateSkillObtained(Date dateSkillObtained) {
        this.dateSkillObtained = dateSkillObtained;
    }

    public Date getDateSkillExpires() {
        return dateSkillExpires;
    }

    public void setDateSkillExpires(Date dateSkillExpires) {
        this.dateSkillExpires = dateSkillExpires;
    }

    public Date getDateExtended() {
        return dateExtended;
    }

    public void setDateExtended(Date dateExtended) {
        this.dateExtended = dateExtended;
    }

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }
}
