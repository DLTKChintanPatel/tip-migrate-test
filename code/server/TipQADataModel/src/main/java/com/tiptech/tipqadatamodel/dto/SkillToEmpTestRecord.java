// LINT_TAG 14EC4E2F74F67E3CF6A543E91C0A93265FFEADF13CE3E31A836BA6729B44C3B8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmpTest;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class SkillToEmpTestRecord extends GSkillsToEmpTest{
    private String courseDesc;
    private String classId;

    public SkillToEmpTestRecord(Object[] element) {
        this.skillLevel = (String)element[0];
        this.pisn = element[1] != null? ((Number)element[1]).longValue() : 0;
        this.businessUnit = (String)element[2];
        this.classScheduleSn = element[3] != null? ((Number)element[3]).longValue() : 0;
        this.courseId = (String)element[4];
        this.dateClassTaken = (Date)element[5];
        this.instructorId = (String)element[6];
        this.dateTestResultEntered = (Date)element[7];
        this.whoEnteredTestResult = (String)element[8];
        this.testConsumed = (String)element[9];
        this.refresherCourseOnly = (String)element[10];
        this.testScore = (String)element[11];
        this.dateTested = (Date)element[12];
        this.testResults = (String)element[13];
        this.GSkillsToEmpTestPk = element[14] != null? ((Number)element[14]).longValue() : 0;
        this.courseDesc = (String)element[15];
        this.classId = element[16] != null ? new BigDecimal(((Number)element[16]).toString()).toString() : null;
                

    }
    
    

    public String getCourseDesc() {
        return courseDesc;
    }

    public void setCourseDesc(String courseDesc) {
        this.courseDesc = courseDesc;
    }

    public String getClassId() {
        return classId;
    }

    public void setClassId(String classId) {
        this.classId = classId;
    }
    
    
}
