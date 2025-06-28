// LINT_TAG 9160C941DAD5A1544DF3FA77A742BBEB80732684CC2D02668FB8BB792F11BED0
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
public class TrainingMethodUpdateResponseDTO extends BaseDTO{
    private TmTrainingMethod trainingMethodRecord;

    public TmTrainingMethod getTrainingMethodRecord() {
        return trainingMethodRecord;
    }

    public void setTrainingMethodRecord(TmTrainingMethod trainingMethodRecord) {
        this.trainingMethodRecord = trainingMethodRecord;
    }
}
