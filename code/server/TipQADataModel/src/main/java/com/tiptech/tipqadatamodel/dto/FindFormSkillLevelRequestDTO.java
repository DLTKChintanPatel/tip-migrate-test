// LINT_TAG 3043DEA2F3E63743133EE3BF06B2246F888B32CCB49575CB04A05AE5FA498A08
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;


/**
 *
 * @author rs
 */
public class FindFormSkillLevelRequestDTO extends BaseRequestDTO{
            private String skillLevel;
            private String skillDesc;
            private String trainingTypeCode;
            private String trainingType;
            private String skillClass;
            private String moduleType;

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

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
    
}
