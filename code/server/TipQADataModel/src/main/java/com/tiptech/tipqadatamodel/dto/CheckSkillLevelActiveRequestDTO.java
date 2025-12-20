// LINT_TAG A83A37939B0EC15A8CFD58525F63E424BF0ECE24C3BC1E469C980745D2301A35
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 * Request DTO for checking if a skill level is active
 *
 * @author TIP
 */
public class CheckSkillLevelActiveRequestDTO extends BaseRequestDTO {

    private String skillLevel;

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }
}
