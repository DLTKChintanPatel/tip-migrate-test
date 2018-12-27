// LINT_TAG 8DB06279607AA529F3522E0BE1BC56F16C6E71B444DDB2370BBBCDBD52869F2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmTrainingMethod;

/**
 *
 * @author rs
 */
public class TrainingMethodUpdateRequestDTO extends BaseRequestDTO{
    private TmTrainingMethod trainingMethodRecord;
    private boolean isNew;

    public TmTrainingMethod getTrainingMethodRecord() {
        return trainingMethodRecord;
    }

    public void setTrainingMethodRecord(TmTrainingMethod trainingMethodRecord) {
        this.trainingMethodRecord = trainingMethodRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
