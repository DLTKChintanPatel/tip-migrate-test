// LINT_TAG 6B3DE6308191F10736AC3A277AFDCC7A0AE987646608F7F2CB30C1AE72034972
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
