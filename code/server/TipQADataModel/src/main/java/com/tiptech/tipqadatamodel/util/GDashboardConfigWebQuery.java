// LINT_TAG 68F62CDBB293043E14478C1FD27C652135BCF5F210164B23BDE26294B44F2D6B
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
 * @author rjw
 *   based off of Query.java, with the extra aggregate properties needed for Dashboard
 */

@JsonIgnoreProperties(ignoreUnknown = true)
public class GDashboardConfigWebQuery {
   
    private List<QueryCriteria> conditions;
    private List<Long> columns;    
    //TODO remove this after changes in dashboard frontend to 'columns'
    private List<Long> columnList;    
    private String queryType;
    private String aggregateFunction;
    private String aggregateColumn;
    private String aggregate;
    private String executeBusinessUnit;
    private String freeFormQuery;
    
    public GDashboardConfigWebQuery() {}
    
    public GDashboardConfigWebQuery(List<QueryCriteria> conditions) {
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
    
    public String getAggregateFunction() {
        return aggregateFunction;
    }

    public void setAggregateFunction(String aggregateFunction) {
        this.aggregateFunction = aggregateFunction;
    }

    public String getAggregateColumn() {
        return aggregateColumn;
    }

    public void setAggregateColumn(String aggregateColumn) {
        this.aggregateColumn = aggregateColumn;
    }

    public String getAggregate() {
        return aggregate;
    }

    public void setAggregate(String aggregate) {
        this.aggregate = aggregate;
    }

    public String getExecuteBusinessUnit() {
        return executeBusinessUnit;
    }

    public void setExecuteBusinessUnit(String executeBusinessUnit) {
        this.executeBusinessUnit = executeBusinessUnit;
    }

    public String getFreeFormQuery() {
        return freeFormQuery;
    }

    public void setFreeFormQuery(String freeFormQuery) {
        this.freeFormQuery = freeFormQuery;
    }
}
