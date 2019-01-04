// LINT_TAG 6BC1EDEB3A4398F364B61CADE9AEAB5D25A431F0D073A53A4430E36CB1B73816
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
