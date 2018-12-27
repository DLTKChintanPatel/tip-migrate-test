// LINT_TAG 8B61AE1BC4C4AA3C890FFBD9A727669B1825BD5AE5BC7211F5BF1433C36701B1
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
}
