// LINT_TAG F2E35BA292272EF571E1CA3EC2F44D963236CCD4592593AF772D26F52DD23D6B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import org.springframework.beans.BeanUtils;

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


    public SkillRelationRecord(GSkillsToEmp gSkillsToEmp, GInspSkillLevel gInspSkillLevel) {
        BeanUtils.copyProperties(gSkillsToEmp, this);
        BeanUtils.copyProperties(gInspSkillLevel, this);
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
