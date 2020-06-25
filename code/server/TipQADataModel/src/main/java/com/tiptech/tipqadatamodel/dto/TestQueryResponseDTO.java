// LINT_TAG BEB0ACAA70592C47FE69EBE08A3970ADD6862C37DF461E48E57574715C29E40D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
public class TestQueryResponseDTO extends BaseRequestDTO{
    private int queryResult;

    public int getQueryResult() {
        return queryResult;
    }

    public void setQueryResult(int queryResult) {
        this.queryResult = queryResult;
    }
}
