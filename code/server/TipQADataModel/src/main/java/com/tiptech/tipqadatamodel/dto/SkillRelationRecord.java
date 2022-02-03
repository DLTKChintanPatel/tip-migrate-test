// LINT_TAG FEF664C4245E7B3EC0598324236C37692202E19C28F2FD9FC3810738FF3E6F34
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class SkillRelationRecord extends GSkillsToEmp{
    private String skillDesc;
    private String appliesToAm;
    private String appliesToCa;
    private String appliesToGt;
    private String appliesToIp;
    private String appliesToRi;
    private String appliesToSn;
    private String appliesToTm;
    private String appliesToNc;
    private String frequencyType;
    private String testingReq;
    private String classesReq;
    private String gradeReq;
    private String certificateReq;


    public SkillRelationRecord( Object[] element) {
        this.skillLevel = (String)element[0];
        this.loginid = (String)element[1];
        this.businessUnit = (String)element[2];
        this.dateSkillObtained = (Date)element[3];
        this.dateSkillExpires = (Date)element[4];
        this.RStatus = (String)element[5];
        this.revision = element[6] != null ? ((Number)element[6]).longValue(): 0L;
        this.dateExtended = (Date)element[7];
        this.reasonModified = (String)element[8];
        this.dateModified = (Date)element[9];
        this.whoModified = (String)element[10];
        this.testScore = (String)element[11];
        this.dateTested = (Date)element[12];
        this.testResult = (String)element[13];
        this.skillRelMtsn = element[14] != null ? ((Number)element[14]).longValue(): null;
        this.attachmentGrp = element[15] != null ? ((Number)element[15]).longValue(): 0L;
        this.nextEscDate = (Date)element[16];
        this.lastEscLoginid = (String)element[17];
        this.pisn = element[18] != null ? ((Number)element[18]).longValue(): null;
        this.skillReq = (String)element[19];
        this.courseOfStudy = (String)element[20];
        this.schoolName = (String)element[21];
        this.dateAttended = (String)element[22];
        this.documentAchieved = (String)element[23];
        this.designationAchieved = (String)element[24];
        this.escsn = element[25] != null ? ((Number)element[25]).longValue(): null;  
        this.origBusinessUnit = (String)element[26];
        this.GSkillsToEmpPk = element[27] != null ? ((Number)element[27]).longValue(): 0;
        this.skillDesc = (String)element[28];
        this.appliesToAm = (String)element[29];
        this.appliesToCa = (String)element[30];
        this.appliesToGt = (String)element[31];
        this.appliesToIp = (String)element[32];
        this.appliesToRi = (String)element[33];
        this.appliesToSn = (String)element[34];   
        this.appliesToTm = (String)element[35];   
        this.appliesToNc = (String)element[36];
        this.frequencyType = (String)element[37];  
        this.testingReq = (String)element[38];  
        this.classesReq = (String)element[39];  
        this.gradeReq = (String)element[40];  
        this.certificateReq = (String)element[41];  
        this.isCommentTextRevised = "F";
        this.commentText = "";
    }
    
    

    public String getSkillDesc() {
        return skillDesc;
    }

    public void setSkillDesc(String skillDesc) {
        this.skillDesc = skillDesc;
    }

    public String getAppliesToAm() {
        return appliesToAm;
    }

    public void setAppliesToAm(String appliesToAm) {
        this.appliesToAm = appliesToAm;
    }

    public String getAppliesToGt() {
        return appliesToGt;
    }

    public void setAppliesToGt(String appliesToGt) {
        this.appliesToGt = appliesToGt;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToRi() {
        return appliesToRi;
    }

    public void setAppliesToRi(String appliesToRi) {
        this.appliesToRi = appliesToRi;
    }

    public String getAppliesToSn() {
        return appliesToSn;
    }

    public void setAppliesToSn(String appliesToSn) {
        this.appliesToSn = appliesToSn;
    }

    public String getAppliesToTm() {
        return appliesToTm;
    }

    public void setAppliesToTm(String appliesToTm) {
        this.appliesToTm = appliesToTm;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getFrequencyType() {
        return frequencyType;
    }

    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
    }

    public String getAppliesToCa() {
        return appliesToCa;
    }

    public void setAppliesToCa(String appliesToCa) {
        this.appliesToCa = appliesToCa;
    }

    public String getTestingReq() {
        return testingReq;
    }

    public void setTestingReq(String testingReq) {
        this.testingReq = testingReq;
    }

    public String getClassesReq() {
        return classesReq;
    }

    public void setClassesReq(String classesReq) {
        this.classesReq = classesReq;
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
    
    
    
    
}
