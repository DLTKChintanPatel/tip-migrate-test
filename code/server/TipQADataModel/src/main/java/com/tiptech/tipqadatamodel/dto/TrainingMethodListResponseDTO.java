// LINT_TAG B3446E401E9488C5A308CD5465FB600C6BCF6C09B02856B8580A1CFAC4F8C1CF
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
