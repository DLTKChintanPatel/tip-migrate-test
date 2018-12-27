// LINT_TAG 179CA4DD5384AF40D6020CBE80D9B1D73945CB1FD2B983A2E9DB904EBCE3E849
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
