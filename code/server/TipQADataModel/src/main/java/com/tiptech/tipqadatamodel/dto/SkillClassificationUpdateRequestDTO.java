// LINT_TAG D1E8A4E6BCFA7D5E38980C5863406EF8F4B87ADFB78AE03F236006332CF9D3A9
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
    private boolean reactivating;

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

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}
