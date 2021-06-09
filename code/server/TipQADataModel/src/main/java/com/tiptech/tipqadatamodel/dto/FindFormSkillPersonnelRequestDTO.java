// LINT_TAG 58209153AA74A839E76A33FE3CA11A9C77A83F9EA98F28572DBC15C1FF8F99CD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author selva
 */
public class FindFormSkillPersonnelRequestDTO extends BaseRequestDTO{
    private String skillLevel;
    private String businessUnit;

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
