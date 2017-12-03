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
    private String queryName;
    private List<QueryCriteria> queryCondition;
    
    public Query() {}
    
    public Query(String queryName, List<QueryCriteria> queryCondition) {
        this.queryName = queryName;
        this.queryCondition = queryCondition;
    }

    public String getQueryName() {
        return queryName;
    }

    public void setQueryName(String queryName) {
        this.queryName = queryName;
    }

    public List<QueryCriteria> getQueryCondition() {
        return queryCondition;
    }

    public void setQueryCondition(List<QueryCriteria> queryCondition) {
        this.queryCondition = queryCondition;
    }
    
}
