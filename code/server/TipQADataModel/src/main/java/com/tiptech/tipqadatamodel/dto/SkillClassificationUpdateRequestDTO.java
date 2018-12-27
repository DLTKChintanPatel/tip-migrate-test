// LINT_TAG 7E3E8FDA9A4038976F11D5840F3085027A35EF41B38F4E98330483DD34FB2CFA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GInspSkillClass;

/**
 *
 * @author rs
 */
public class SkillClassificationUpdateRequestDTO extends BaseRequestDTO{
    private GInspSkillClass skillClassificationRecord;
    private boolean isNew;

    public GInspSkillClass getSkillClassificationRecord() {
        return skillClassificationRecord;
    }

    public void setSkillClassificationRecord(GInspSkillClass skillClassificationRecord) {
        this.skillClassificationRecord = skillClassificationRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
