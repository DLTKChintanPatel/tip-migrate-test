// LINT_TAG 95440621049AD5A252E8B5CC909B3106F9FC12280F0A493D8B9D1419E6DF32FE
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
public class ClassCodeListRequestDTO extends BaseRequestDTO{
    private String classification;
    private String description;
    private String classCriticalityCode;

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getClassCriticalityCode() {
        return classCriticalityCode;
    }

    public void setClassCriticalityCode(String classCriticalityCode) {
        this.classCriticalityCode = classCriticalityCode;
    }
}
