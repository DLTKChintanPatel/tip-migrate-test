// LINT_TAG 52F6A0140DFE0B22379FE993C0F1BAD7F36E71AA1089F19353B6440B8427A109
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
public class TrainingTypeUpdateResponseDTO extends BaseDTO {
    private TmTrainingType trainingTypeRecord;

    public TmTrainingType getTrainingTypeRecord() {
        return trainingTypeRecord;
    }

    public void setTrainingTypeRecord(TmTrainingType trainingTypeRecord) {
        this.trainingTypeRecord = trainingTypeRecord;
    }
}
