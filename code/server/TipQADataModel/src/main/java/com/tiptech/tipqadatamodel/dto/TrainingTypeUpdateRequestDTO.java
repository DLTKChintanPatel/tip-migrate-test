// LINT_TAG 7A1B1F37D45897861C44239AA88309CAD1D38A7BF8899B393F114E9E7FD79EFB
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
