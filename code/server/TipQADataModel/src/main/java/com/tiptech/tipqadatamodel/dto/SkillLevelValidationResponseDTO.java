// LINT_TAG CDC65480778632266618498C919B48EE59EFE409AC82D75570BB0A29833FA36B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class SkillLevelValidationResponseDTO extends BaseDTO{
    private List<UserSkillLevelAccessInfo> skillList;

    public List<UserSkillLevelAccessInfo> getSkillList() {
        return skillList;
    }

    public void setSkillList(List<UserSkillLevelAccessInfo> skillList) {
        this.skillList = skillList;
    }
    
}
