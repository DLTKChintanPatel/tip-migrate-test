// LINT_TAG 173F2DE487A45BF6DCD3299407D86D8A9813A8CF602C8352FC674870E4A907CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class TrainingMethodListRequestDTO extends BaseRequestDTO{
    private String trainingMethod;
    private String trainingMethodDesc;

    public String getTrainingMethod() {
        return trainingMethod;
    }

    public void setTrainingMethod(String trainingMethod) {
        this.trainingMethod = trainingMethod;
    }

    public String getTrainingMethodDesc() {
        return trainingMethodDesc;
    }

    public void setTrainingMethodDesc(String trainingMethodDesc) {
        this.trainingMethodDesc = trainingMethodDesc;
    }
}
