// LINT_TAG A96E6CB5F06F9813CD71D484F7C5A8F8976B72B56DB35A48830DD8E835F702DB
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
