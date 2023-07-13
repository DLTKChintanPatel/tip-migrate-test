// LINT_TAG D7E91D555B75797C7DEFD1CF708D563B818C04ED1CD56CFF44071EA6141BD9EB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author selva
 */
public class FindFormSkillPersonnelRequestDTO extends BaseRequestDTO{
    private List<String> skillLevelList;
    private String businessUnit;
    private String operationType;
    private String supervisor;

    public List<String> getSkillLevelList() {
        return skillLevelList;
    }

    public void setSkillLevelList(List<String> skillLevelList) {
        this.skillLevelList = skillLevelList;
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

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }
}
