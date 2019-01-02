// LINT_TAG 58209153AA74A839E76A33FE3CA11A9C77A83F9EA98F28572DBC15C1FF8F99CD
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
