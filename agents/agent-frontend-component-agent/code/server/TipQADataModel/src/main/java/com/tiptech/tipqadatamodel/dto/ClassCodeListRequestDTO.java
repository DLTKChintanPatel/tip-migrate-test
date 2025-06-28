// LINT_TAG E52475E27C40BD17BC46B235E378B88B2392AAA3308C9981FE6160E1010F32C5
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
