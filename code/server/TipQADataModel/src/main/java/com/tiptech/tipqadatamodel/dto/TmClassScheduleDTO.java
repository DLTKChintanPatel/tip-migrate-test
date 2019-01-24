
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class TmClassScheduleDTO {
    
    //TmTrainingClass
    private long tmTrainingClassPk;
    private long trainingClassSn;
    private String trainingClassDesc;
    private String courseId;
    private String skillLevel;
    private String courseDurationType;
    private BigDecimal courseDuration;
    private String trainingMethod;
    private String roomSetup;
    private String trainingLocation;
    private String instructorId;
    private Date plannedStartDate;
    private Date plannedEndDate;
    private Date dateCompleted;
    private String startTime;
    private String endTime;
    private Integer minAttendees;
    private Integer maxAttendees;
    private String surveyReq;
    private String followupSurveyReq;
    private String surveyFreq;
    private BigDecimal courseBudget;
    private String budgetApproved;
    private BigDecimal actualCost;
    private Long tcMtsn;
    private long attachmentGrp;
    private String businessUnit;
    private String RStatus;
    private long revision;
    private String whoModified;
    private Date dateModified;
    private Long tiMtsn;
    private long attachmentGrp2;
    private String registrationNotificationSent;
    private String testingReq;
    private String gradeReq;
    private String certificateReq;
    private String refresherCourseOnly;
    private String gradeParams;
    private String updatePersonnelToSkillRel;
    
    //TmCourseTemplates
    private String courseDesc;
    
    //GInspSkillLevel
    private String skillDesc;
    //TmClassSchedule
    private long tmClassSchedulePk;
    private long classScheduleSn;
    //private long trainingClassSn;
    private String personnelId;
    private Date dateAdded;
    private String scheduled;
    private String confirmed;
    private String attendance;
    private String reasonForAbsence;
    private Long csMtsn;
    //private long attachmentGrp;
    //private String businessUnit;
    private String reasonModified;
   // private long revision;
    //private String whoModified;
    //private Date dateModified;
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
    
    
    public long getTmTrainingClassPk() {
        return tmTrainingClassPk;
    }

    public void setTmTrainingClassPk(long tmTrainingClassPk) {
        this.tmTrainingClassPk = tmTrainingClassPk;
    }

    public long getTrainingClassSn() {
        return trainingClassSn;
    }

    public void setTrainingClassSn(long trainingClassSn) {
        this.trainingClassSn = trainingClassSn;
    }

    public String getTrainingClassDesc() {
        return trainingClassDesc;
    }

    public void setTrainingClassDesc(String trainingClassDesc) {
        this.trainingClassDesc = trainingClassDesc;
    }

    public String getCourseId() {
        return courseId;
    }

    public void setCourseId(String courseId) {
        this.courseId = courseId;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getCourseDurationType() {
        return courseDurationType;
    }

    public void setCourseDurationType(String courseDurationType) {
        this.courseDurationType = courseDurationType;
    }

    public BigDecimal getCourseDuration() {
        return courseDuration;
    }

    public void setCourseDuration(BigDecimal courseDuration) {
        this.courseDuration = courseDuration;
    }

    public String getTrainingMethod() {
        return trainingMethod;
    }

    public void setTrainingMethod(String trainingMethod) {
        this.trainingMethod = trainingMethod;
    }

    public String getRoomSetup() {
        return roomSetup;
    }

    public void setRoomSetup(String roomSetup) {
        this.roomSetup = roomSetup;
    }

    public String getTrainingLocation() {
        return trainingLocation;
    }

    public void setTrainingLocation(String trainingLocation) {
        this.trainingLocation = trainingLocation;
    }

    public String getInstructorId() {
        return instructorId;
    }

    public void setInstructorId(String instructorId) {
        this.instructorId = instructorId;
    }

    public Date getPlannedStartDate() {
        return plannedStartDate;
    }

    public void setPlannedStartDate(Date plannedStartDate) {
        this.plannedStartDate = plannedStartDate;
    }

    public Date getPlannedEndDate() {
        return plannedEndDate;
    }

    public void setPlannedEndDate(Date plannedEndDate) {
        this.plannedEndDate = plannedEndDate;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
    }

    public Integer getMinAttendees() {
        return minAttendees;
    }

    public void setMinAttendees(Integer minAttendees) {
        this.minAttendees = minAttendees;
    }

    public Integer getMaxAttendees() {
        return maxAttendees;
    }

    public void setMaxAttendees(Integer maxAttendees) {
        this.maxAttendees = maxAttendees;
    }

    public String getSurveyReq() {
        return surveyReq;
    }

    public void setSurveyReq(String surveyReq) {
        this.surveyReq = surveyReq;
    }

    public String getFollowupSurveyReq() {
        return followupSurveyReq;
    }

    public void setFollowupSurveyReq(String followupSurveyReq) {
        this.followupSurveyReq = followupSurveyReq;
    }

    public String getSurveyFreq() {
        return surveyFreq;
    }

    public void setSurveyFreq(String surveyFreq) {
        this.surveyFreq = surveyFreq;
    }

    public BigDecimal getCourseBudget() {
        return courseBudget;
    }

    public void setCourseBudget(BigDecimal courseBudget) {
        this.courseBudget = courseBudget;
    }

    public String getBudgetApproved() {
        return budgetApproved;
    }

    public void setBudgetApproved(String budgetApproved) {
        this.budgetApproved = budgetApproved;
    }

    public BigDecimal getActualCost() {
        return actualCost;
    }

    public void setActualCost(BigDecimal actualCost) {
        this.actualCost = actualCost;
    }

    public Long getTcMtsn() {
        return tcMtsn;
    }

    public void setTcMtsn(Long tcMtsn) {
        this.tcMtsn = tcMtsn;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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

    public Long getTiMtsn() {
        return tiMtsn;
    }

    public void setTiMtsn(Long tiMtsn) {
        this.tiMtsn = tiMtsn;
    }

    public long getAttachmentGrp2() {
        return attachmentGrp2;
    }

    public void setAttachmentGrp2(long attachmentGrp2) {
        this.attachmentGrp2 = attachmentGrp2;
    }

    public String getRegistrationNotificationSent() {
        return registrationNotificationSent;
    }

    public void setRegistrationNotificationSent(String registrationNotificationSent) {
        this.registrationNotificationSent = registrationNotificationSent;
    }

    public String getTestingReq() {
        return testingReq;
    }

    public void setTestingReq(String testingReq) {
        this.testingReq = testingReq;
    }

    public String getGradeReq() {
        return gradeReq;
    }

    public void setGradeReq(String gradeReq) {
        this.gradeReq = gradeReq;
    }

    public String getCertificateReq() {
        return certificateReq;
    }

    public void setCertificateReq(String certificateReq) {
        this.certificateReq = certificateReq;
    }

    public String getRefresherCourseOnly() {
        return refresherCourseOnly;
    }

    public void setRefresherCourseOnly(String refresherCourseOnly) {
        this.refresherCourseOnly = refresherCourseOnly;
    }

    public String getGradeParams() {
        return gradeParams;
    }

    public void setGradeParams(String gradeParams) {
        this.gradeParams = gradeParams;
    }

    public String getUpdatePersonnelToSkillRel() {
        return updatePersonnelToSkillRel;
    }

    public void setUpdatePersonnelToSkillRel(String updatePersonnelToSkillRel) {
        this.updatePersonnelToSkillRel = updatePersonnelToSkillRel;
    }

    public String getCourseDesc() {
        return courseDesc;
    }

    public void setCourseDesc(String courseDesc) {
        this.courseDesc = courseDesc;
    }

    public String getSkillDesc() {
        return skillDesc;
    }

    public void setSkillDesc(String skillDesc) {
        this.skillDesc = skillDesc;
    }
    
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

    public String getReasonModified() {
        return reasonModified;
    }

    public void setReasonModified(String reasonModified) {
        this.reasonModified = reasonModified;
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
    
    
}
