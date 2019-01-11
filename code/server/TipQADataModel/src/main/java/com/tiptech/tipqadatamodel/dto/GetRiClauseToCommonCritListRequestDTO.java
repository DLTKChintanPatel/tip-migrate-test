// LINT_TAG 83C650EA99C0FC48AAB69AE224D3081683A723F68F05540BB91D710713605E2A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class GetRiClauseToCommonCritListRequestDTO extends BaseRequestDTO{
    private String clauseCode;

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }
}
