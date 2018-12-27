// LINT_TAG 111C44F58BDA8DCAB269E999B85D973E8DD6D240CB71428C689DAA73124867C7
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
public class SkillClassificationUpdateResponseDTO extends BaseDTO{
    private GInspSkillClass skillClassificationRecord;

    public GInspSkillClass getSkillClassificationRecord() {
        return skillClassificationRecord;
    }

    public void setSkillClassificationRecord(GInspSkillClass skillClassificationRecord) {
        this.skillClassificationRecord = skillClassificationRecord;
    }
}
