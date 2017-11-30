/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

/**
 *
 * @author pkk
 */
public class QueryCriteria {
    private String columnValue;
    private String operationValue;
    private String criteriaValue;
    
    public QueryCriteria() {}
    
    public QueryCriteria(String columnValue, String operationValue, String criteriaValue) {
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

    public String getCriteriaValue() {
        return criteriaValue;
    }

    public void setCriteriaValue(String criteriaValue) {
        this.criteriaValue = criteriaValue;
    }
    
}
