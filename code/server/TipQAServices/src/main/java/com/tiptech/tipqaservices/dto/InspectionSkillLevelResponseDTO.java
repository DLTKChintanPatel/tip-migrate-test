/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class InspectionSkillLevelResponseDTO extends BaseDTO{
    private List<GInspSkillLevel> gInspSkillLevel;

    public List<GInspSkillLevel> getgInspSkillLevel() {
        return gInspSkillLevel;
    }

    public void setgInspSkillLevel(List<GInspSkillLevel> gInspSkillLevel) {
        this.gInspSkillLevel = gInspSkillLevel;
    }
    
    
}
