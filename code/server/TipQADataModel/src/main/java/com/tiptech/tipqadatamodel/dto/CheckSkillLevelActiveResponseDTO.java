// LINT_TAG CDC65480778632266618498C919B48EE59EFE409AC82D75570BB0A29833FA36B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 * Response DTO for checking if a skill level is active
 *
 * @author TIP
 */
public class CheckSkillLevelActiveResponseDTO extends BaseDTO {

    @JsonProperty("isActive")
    private boolean isActive;
    private String skillLevel;

    public boolean isActive() {
        return isActive;
    }

    public void setIsActive(boolean isActive) {
        this.isActive = isActive;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }
}
