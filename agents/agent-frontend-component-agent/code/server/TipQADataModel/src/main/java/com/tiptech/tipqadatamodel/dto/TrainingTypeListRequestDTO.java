// LINT_TAG 51D03448204F11622147848A42A0AD623C3BD33D8512D30FF4416A7FB91D41F9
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
public class TrainingTypeListRequestDTO extends BaseRequestDTO{
    private String trainingType;
    private String trainingTypeDesc;

    public String getTrainingType() {
        return trainingType;
    }

    public void setTrainingType(String trainingType) {
        this.trainingType = trainingType;
    }

    public String getTrainingTypeDesc() {
        return trainingTypeDesc;
    }

    public void setTrainingTypeDesc(String trainingTypeDesc) {
        this.trainingTypeDesc = trainingTypeDesc;
    }
    
}
