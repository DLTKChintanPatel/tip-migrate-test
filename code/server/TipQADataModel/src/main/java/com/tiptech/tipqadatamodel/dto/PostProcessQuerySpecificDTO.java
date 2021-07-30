// LINT_TAG 943355C86BC1B351BAE17A9B6602FCCF4F5CDF492FCF6216B412812F8DB34015
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Enosis
 */
public class PostProcessQuerySpecificDTO extends QuerySpecificDTO {
    private String fieldName;

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }
}
