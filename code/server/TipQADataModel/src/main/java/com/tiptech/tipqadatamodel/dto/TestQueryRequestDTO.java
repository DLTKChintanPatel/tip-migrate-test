// LINT_TAG CF0AA67ED908A726B639F7BBA0B4DE39BB2065FE428082A5837962135F970B8D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
public class TestQueryRequestDTO extends BaseRequestDTO{
    private String querySQL;

    public String getQuerySQL() {
        return querySQL;
    }

    public void setQuerySQL(String querySQL) {
        this.querySQL = querySQL;
    }
}
