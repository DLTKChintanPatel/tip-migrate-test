// LINT_TAG B32E4886479D4EF44450991CADA1E06A2F7BE44B230A78AC9D053D630DB83773
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmTrainingType;
import java.util.List;

/**
 *
 * @author rs
 */
public class TrainingTypeListResponseDTO extends BaseDTO{
    private List<TmTrainingType> trainingTypeList;

    public List<TmTrainingType> getTrainingTypeList() {
        return trainingTypeList;
    }

    public void setTrainingTypeList(List<TmTrainingType> trainingTypeList) {
        this.trainingTypeList = trainingTypeList;
    }
}
