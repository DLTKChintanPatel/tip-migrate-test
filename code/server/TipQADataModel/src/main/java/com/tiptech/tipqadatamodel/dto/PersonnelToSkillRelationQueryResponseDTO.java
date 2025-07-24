// LINT_TAG E100ED6AEC622A36CBE8FE717E90A7C782DD583F8A4E7D75355257D0B801DB3E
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
    private long totalCount;

    public List<PersonnelToSkillRelationObject> getPersonnelToSkillRelList() {
        return personnelToSkillRelList;
    }

    public void setPersonnelToSkillRelList(List<PersonnelToSkillRelationObject> personnelToSkillRelList) {
        this.personnelToSkillRelList = personnelToSkillRelList;
    }

    public long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(long totalCount) {
        this.totalCount = totalCount;
    }
}
