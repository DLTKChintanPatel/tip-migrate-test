// LINT_TAG 475B4A7B68A440972042DA59FC59D943B52FD9CB4FED5FD3AD69C90AA9BDE333
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmTrainingType;

/**
 *
 * @author rs
 */
public class TrainingTypeUpdateRequestDTO extends BaseRequestDTO{
    private TmTrainingType trainingTypeRecord;
    private boolean isNew;
    private boolean reactivating;

    public TmTrainingType getTrainingTypeRecord() {
        return trainingTypeRecord;
    }

    public void setTrainingTypeRecord(TmTrainingType trainingTypeRecord) {
        this.trainingTypeRecord = trainingTypeRecord;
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
