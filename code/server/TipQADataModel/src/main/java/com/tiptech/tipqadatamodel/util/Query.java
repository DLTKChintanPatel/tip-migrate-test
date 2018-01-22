/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.util.List;

/**
 *
 * @author pkk
 */
public class Query {
    private List<QueryCriteria> conditions;

    private List<Long> columns;
    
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
    
    
}
