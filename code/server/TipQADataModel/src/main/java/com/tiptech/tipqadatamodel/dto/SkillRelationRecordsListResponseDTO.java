// LINT_TAG E01A7D7366CFEEDD794B5FAAECAD3A1139A1736A86F62031BFAE2D7282F12FD4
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
