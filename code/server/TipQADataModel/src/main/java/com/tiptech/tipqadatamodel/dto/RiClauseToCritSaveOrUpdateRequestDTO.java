// LINT_TAG B4382A728E36D7E82BBD71F5BA30A4B0F82161872C6D0533C5D7D50BD67A9DF6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class RiClauseToCritSaveOrUpdateRequestDTO extends BaseRequestDTO{
    private List<RiClauseToCommonCrit> clauseToCommonCritList;
    private String clauseCode;

    public List<RiClauseToCommonCrit> getClauseToCommonCritList() {
        return clauseToCommonCritList;
    }

    public void setClauseToCommonCritList(List<RiClauseToCommonCrit> clauseToCommonCritList) {
        this.clauseToCommonCritList = clauseToCommonCritList;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }
}
