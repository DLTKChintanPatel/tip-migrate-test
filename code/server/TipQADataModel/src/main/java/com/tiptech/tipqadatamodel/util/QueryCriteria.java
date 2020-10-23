// LINT_TAG 93761D8ECBB469FB8740BA1237027EC843CD63489C2D1A2FAAF2066A11EAD0F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;

import java.util.List;

/**
 *
 * @author pkk
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public class QueryCriteria {
    private String columnValue;
    private String operationValue;
    @JsonDeserialize(using=JsonListSafeDeserializer.class)
    private List criteriaValue;
    
    public QueryCriteria() {
    }
    
    public QueryCriteria(String columnValue, String operationValue, List criteriaValue) {
        this.columnValue = columnValue;
        this.operationValue = operationValue;
        this.criteriaValue = criteriaValue;
    }

    public String getColumnValue() {
        return columnValue;
    }

    public void setColumnValue(String columnValue) {
        this.columnValue = columnValue;
    }

    public String getOperationValue() {
        return operationValue;
    }

    public void setOperationValue(String operationValue) {
        this.operationValue = operationValue;
    }

    public List getCriteriaValue() {
        return criteriaValue;
    }

    public void setCriteriaValue(List criteriaValue) {
        this.criteriaValue = criteriaValue;
    }
    
}
