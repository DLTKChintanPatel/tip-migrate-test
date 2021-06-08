// LINT_TAG 35D0A4E91C81DCC2FF420FC5B76D19ABF336718CB4101F8332532CE958E59C54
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
