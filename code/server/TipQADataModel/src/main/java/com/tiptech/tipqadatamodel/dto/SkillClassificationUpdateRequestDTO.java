// LINT_TAG 779025DE72271BCB4F6DE3489785A59D4FA74FC51539702D8F323BBBAB31AC55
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
    private boolean isReactivating;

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

    public boolean getIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean reactivating) {
        isReactivating = reactivating;
    }
}
