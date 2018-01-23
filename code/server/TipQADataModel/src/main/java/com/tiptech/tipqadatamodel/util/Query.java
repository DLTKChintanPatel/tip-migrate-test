/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.List;

/**
 *
 * @author pkk
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public class Query {
    private List<QueryCriteria> conditions;

    private List<Long> columns;
    
    //TODO remove this after changes in dashboard frontend to 'columns'
    private List<Long> columnList;
    
    private String queryType;
    
    public Query() {}
    
    public Query(List<QueryCriteria> conditions) {
        this.conditions = conditions;
    }

    public List<QueryCriteria> getConditions() {
        return conditions;
    }

    public void setConditions(List<QueryCriteria> conditions) {
        this.conditions = conditions;
    }

    public List<Long> getColumns() {
        return columns;
    }

    public void setColumns(List<Long> columns) {
        this.columns = columns;
    }

    public String getQueryType() {
        return queryType;
    }

    public void setQueryType(String queryType) {
        this.queryType = queryType;
    }

    public List<Long> getColumnList() {
        return columnList;
    }

    public void setColumnList(List<Long> columnList) {
        this.columnList = columnList;
    }
    
    
}
