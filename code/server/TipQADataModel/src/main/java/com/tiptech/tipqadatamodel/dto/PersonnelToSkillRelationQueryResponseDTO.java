// LINT_TAG 42770DAC46B2A9B1E09971132FB76B151CA5A335FEA13010B1FA142925F431AC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class PersonnelToSkillRelationQueryResponseDTO extends BaseDTO{
    private List<PersonnelToSkillRelationObject> personnelToSkillRelList;

    public List<PersonnelToSkillRelationObject> getPersonnelToSkillRelList() {
        return personnelToSkillRelList;
    }

    public void setPersonnelToSkillRelList(List<PersonnelToSkillRelationObject> personnelToSkillRelList) {
        this.personnelToSkillRelList = personnelToSkillRelList;
    }
    
}
