// LINT_TAG CB3EA0516119FEA950E0C71811E0CD26D3A9C12D37B388689263B7BACF659769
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
