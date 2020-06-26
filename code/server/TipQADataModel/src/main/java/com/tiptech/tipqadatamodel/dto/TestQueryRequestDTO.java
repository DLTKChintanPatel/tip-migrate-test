// LINT_TAG 79058831BEF449E552BBB0B364F5A8CBBB9291F9E6B8AEB612BA82A3425AFB4C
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
