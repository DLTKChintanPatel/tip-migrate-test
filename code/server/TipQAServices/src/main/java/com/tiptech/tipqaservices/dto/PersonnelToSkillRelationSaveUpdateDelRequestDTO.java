// LINT_TAG 1012FB9D9C0052CC8FF2C839FF0CC2454594A7C0F5BBE54D063E2E031FBE2E58
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class PersonnelToSkillRelationSaveUpdateDelRequestDTO extends BaseDTO{
    private List<GSkillsToEmp> personnelToSkillRelList;
    private String businessUnit;
    private long pisn;

    public List<GSkillsToEmp> getPersonnelToSkillRelList() {
        return personnelToSkillRelList;
    }

    public void setPersonnelToSkillRelList(List<GSkillsToEmp> personnelToSkillRelList) {
        this.personnelToSkillRelList = personnelToSkillRelList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getPisn() {
        return pisn;
    }

    public void setPisn(long pisn) {
        this.pisn = pisn;
    }
    
    
}
