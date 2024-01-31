/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class TmClassListRequestDTO extends BaseRequestDTO{
    
    private long trainingClassSn;
    private String courseId;
    private String skillLevel;
    private String courseDurationType;
    private String trainingMethod;
    private String roomSetup;
    private String trainingLocation;
    private String instructorId;
    private String startTime;
    private String endTime;
    private String testingReq;
    private String certificateReq;
    private String gradeReq;
    private String refresherCourseOnly;
    private String gradeParams;
    @JsonProperty("RStatus")
    private String RStatus;
    private Date plannedStartDate;
    private Date plannedEndDate;
    private String businessUnit;

    public long getTrainingClassSn() {
        return trainingClassSn;
    }

    public void setTrainingClassSn(long trainingClassSn) {
        this.trainingClassSn = trainingClassSn;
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

    public String getTestingReq() {
        return testingReq;
    }

    public void setTestingReq(String testingReq) {
        this.testingReq = testingReq;
    }

    public String getCertificateReq() {
        return certificateReq;
    }

    public void setCertificateReq(String certificateReq) {
        this.certificateReq = certificateReq;
    }

    public String getGradeReq() {
        return gradeReq;
    }

    public void setGradeReq(String gradeReq) {
        this.gradeReq = gradeReq;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    

}
