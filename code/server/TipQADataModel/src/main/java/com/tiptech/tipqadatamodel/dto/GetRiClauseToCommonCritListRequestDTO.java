// LINT_TAG 5E7EB3996680195E809EEB3D9E90DB63712C88ED490D4879B5CD948926A1EDA4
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
