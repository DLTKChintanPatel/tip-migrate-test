// LINT_TAG BE230A29B5FB1881AD6280F41376CA45D2EA9BDC9D431F8E7E09811E9A87F467
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmpTest;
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
        this.classId = (String)element[16];pwd
                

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
