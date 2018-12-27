// LINT_TAG 8B3CD458B05E6465EE33AD2A7F5FE2653D16D83C6C637A9F7A8030A31757A959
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
