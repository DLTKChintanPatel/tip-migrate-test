// LINT_TAG 841ADFB9453A7D52E6D1CC306F9C9C6C53CA590BB218264A22C317F1E3F39B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class LabelValuePairDTO {
    private String fieldLabel;
    private String fieldValue;
    private String fieldType;

    public  LabelValuePairDTO() {

    }
        
    public LabelValuePairDTO(String fieldLabel, String fieldValue) {
        this.fieldLabel = fieldLabel;
        this.fieldValue = fieldValue;
    }

    public LabelValuePairDTO(String fieldLabel, String fieldValue, String fieldType) {
        this.fieldLabel = fieldLabel;
        this.fieldValue = fieldValue;
        this.fieldType = fieldType;
    }

    public String getFieldLabel() {
        return fieldLabel;
    }

    public void setFieldLabel(String fieldLabel) {
        this.fieldLabel = fieldLabel;
    }

    public String getFieldValue() {
        return fieldValue;
    }

    public void setFieldValue(String fieldValue) {
        this.fieldValue = fieldValue;
    }

    public String getFieldType() {
        return fieldType;
    }

    public void setFieldType(String fieldType) {
        this.fieldType = fieldType;
    }
}
