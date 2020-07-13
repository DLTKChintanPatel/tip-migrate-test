// LINT_TAG EEB3EA4B97BB5515ECAADA6FF03FA83A180E2D26C631048EC1624FD40E5CBFB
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
