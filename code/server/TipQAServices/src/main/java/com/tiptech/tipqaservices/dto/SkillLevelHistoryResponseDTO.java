// LINT_TAG 79A2D33F5CB48BA0FAFF990FC55EF83A297CC065DEFF0918AB0B871F37333F3F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevelAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SkillLevelHistoryResponseDTO extends BaseDTO{
    private List<GInspSkillLevelAudit> skillLevelHistoryList;

    public List<GInspSkillLevelAudit> getSkillLevelHistoryList() {
        return skillLevelHistoryList;
    }

    public void setSkillLevelHistoryList(List<GInspSkillLevelAudit> skillLevelHistoryList) {
        this.skillLevelHistoryList = skillLevelHistoryList;
    }
    
    
}
