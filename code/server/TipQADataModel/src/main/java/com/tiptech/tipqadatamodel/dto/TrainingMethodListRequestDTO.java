// LINT_TAG A915B41C6A256ED8295A9680237F3DA615DE171A4882753BD02F05B743B1D426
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
