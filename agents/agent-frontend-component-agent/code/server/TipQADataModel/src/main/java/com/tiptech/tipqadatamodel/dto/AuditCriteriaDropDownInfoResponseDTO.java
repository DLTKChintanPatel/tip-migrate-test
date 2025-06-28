// LINT_TAG 8CF99B2D6E9D8430824F71483D18D3B85E1D1BCF499A88DBAE4F8A753E9C9AEB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import java.util.List;

/**
 *
 * @author rs
 */
public class AuditCriteriaDropDownInfoResponseDTO extends BaseDTO{
     private List<GInspSkillLevel> skillLevelList;

    public List<GInspSkillLevel> getSkillLevelList() {
        return skillLevelList;
    }

    public void setSkillLevelList(List<GInspSkillLevel> skillLevelList) {
        this.skillLevelList = skillLevelList;
    }
}
