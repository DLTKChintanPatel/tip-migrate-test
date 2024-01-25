// LINT_TAG FD2906FA5448CCEB2A427C14701B82D8DC3A46AE08D59D7AE6AF73404BB5C40C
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
    private boolean reactivating;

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

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}
