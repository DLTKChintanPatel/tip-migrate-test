/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class PersonnelIdWithExpiredSkillRequestDTO {
    private String skillLevel;
    private int lookAheadDays;
    private String businessUnit;

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public int getLookAheadDays() {
        return lookAheadDays;
    }

    public void setLookAheadDays(int lookAheadDays) {
        this.lookAheadDays = lookAheadDays;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
