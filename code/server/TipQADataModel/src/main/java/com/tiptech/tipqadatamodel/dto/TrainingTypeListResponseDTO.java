// LINT_TAG 4A4B0117319C69578E1D89F96F25322C5497892D6F79948063F41B79BFCCE738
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
