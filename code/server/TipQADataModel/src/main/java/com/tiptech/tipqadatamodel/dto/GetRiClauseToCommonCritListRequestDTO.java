// LINT_TAG 4DCAC9CFF2E3BECA68FAD5F0FE6B3F880C9702F353B4D794D91CE5C46F8B5925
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
