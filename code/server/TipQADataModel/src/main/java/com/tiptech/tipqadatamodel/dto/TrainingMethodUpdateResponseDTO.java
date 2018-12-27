// LINT_TAG 62644C3E3F5A69F32071560D41898F15C17476EC3F558F0F16503DE84377FB19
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
