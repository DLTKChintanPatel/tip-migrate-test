/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class FindFormInspectionSkillLevelRequestDTO {
    private String skillLevel;
    private String skillDesc;
    private String trainingTypeCode;
    private String trainingType;
    private String skillClass;
    private String businessUnit;
    private String appliseToIp;

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getSkillDesc() {
        return skillDesc;
    }

    public void setSkillDesc(String skillDesc) {
        this.skillDesc = skillDesc;
    }

    public String getTrainingTypeCode() {
        return trainingTypeCode;
    }

    public void setTrainingTypeCode(String trainingTypeCode) {
        this.trainingTypeCode = trainingTypeCode;
    }

    public String getTrainingType() {
        return trainingType;
    }

    public void setTrainingType(String trainingType) {
        this.trainingType = trainingType;
    }

    public String getSkillClass() {
        return skillClass;
    }

    public void setSkillClass(String skillClass) {
        this.skillClass = skillClass;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliseToIp() {
        return appliseToIp;
    }

    public void setAppliseToIp(String appliseToIp) {
        this.appliseToIp = appliseToIp;
    }
    
}
