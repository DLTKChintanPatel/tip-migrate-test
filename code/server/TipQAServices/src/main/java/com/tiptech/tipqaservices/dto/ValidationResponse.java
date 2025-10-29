// LINT_TAG DB452AFA3962669A4BDC80A7BFE4B454ABBB43E1E9139F60994C4E9CBF23FCF7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class ValidationResponse {
    private String fieldName;
    private String validationType;
    private String letter;

    public ValidationResponse() {
    }

    public ValidationResponse(String fieldName, String validationType) {
        this.fieldName = fieldName;
        this.validationType = validationType;
    }

    public ValidationResponse(String fieldName, String validationType, String letter) {
        this.fieldName = fieldName;
        this.validationType = validationType;
        this.letter = letter;
    }

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public String getValidationType() {
        return validationType;
    }

    public void setValidationType(String validationType) {
        this.validationType = validationType;
    }

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }
    

}
