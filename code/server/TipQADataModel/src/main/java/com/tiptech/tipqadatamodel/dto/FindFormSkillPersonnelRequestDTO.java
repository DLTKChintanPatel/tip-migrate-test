// LINT_TAG 117D04B3423C35A2E962A71EAB00B6D91FB6485234217C88989A1BF6C4742D64
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author selva
 */
public class FindFormSkillPersonnelRequestDTO extends BaseRequestDTO{
    private String skillLevel;
    private String businessUnit;
    private String operationType;
    private boolean fromSfeDashboard;

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOperationType() {
        return operationType;
    }

    public void setOperationType(String operationType) {
        this.operationType = operationType;
    }

    public boolean isFromSfeDashboard() {
        return fromSfeDashboard;
    }

    public void setFromSfeDashboard(boolean fromSfeDashboard) {
        this.fromSfeDashboard = fromSfeDashboard;
    }
}
