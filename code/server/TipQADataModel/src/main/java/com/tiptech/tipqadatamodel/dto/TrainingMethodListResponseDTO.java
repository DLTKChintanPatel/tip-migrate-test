// LINT_TAG 31780E386D02962D9756B9B94465066C8FC44CB1184FEDA66A1DC03DCC07BA08
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmTrainingMethod;
import java.util.List;

/**
 *
 * @author rs
 */
public class TrainingMethodListResponseDTO extends BaseDTO {
    private List<TmTrainingMethod> trainingMethodList;

    public List<TmTrainingMethod> getTrainingMethodList() {
        return trainingMethodList;
    }

    public void setTrainingMethodList(List<TmTrainingMethod> trainingMethodList) {
        this.trainingMethodList = trainingMethodList;
    }
}
