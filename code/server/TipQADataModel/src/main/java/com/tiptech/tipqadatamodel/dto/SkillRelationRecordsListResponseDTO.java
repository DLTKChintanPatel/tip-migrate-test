// LINT_TAG 746ED92C77110CB06D702B5D86C00034A029327BE4FBE46BD631D4FA4CD357EE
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
public class SkillRelationRecordsListResponseDTO extends BaseDTO{
    private List<SkillRelationRecord> skillRealtionList;

    public List<SkillRelationRecord> getSkillRealtionList() {
        return skillRealtionList;
    }

    public void setSkillRealtionList(List<SkillRelationRecord> skillRealtionList) {
        this.skillRealtionList = skillRealtionList;
    }
   
}
