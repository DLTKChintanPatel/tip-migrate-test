// LINT_TAG D90C8A0F46DFAFABA954AC9EDEA0F7C2CA67F2F3AC30761E374995987B78B266
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class SkillClassificationListRequestDTO extends BaseRequestDTO{
    private String skillClass;
    private String skillClassDesc;

    public String getSkillClass() {
        return skillClass;
    }

    public void setSkillClass(String skillClass) {
        this.skillClass = skillClass;
    }

    public String getSkillClassDesc() {
        return skillClassDesc;
    }

    public void setSkillClassDesc(String skillClassDesc) {
        this.skillClassDesc = skillClassDesc;
    }
}
