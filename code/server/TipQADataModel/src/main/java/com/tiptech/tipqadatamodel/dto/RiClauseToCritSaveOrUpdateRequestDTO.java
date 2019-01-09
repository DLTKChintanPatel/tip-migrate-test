// LINT_TAG 56E7FE959A5BAF1378CFED6B93B29099B1099D01FE2E7FC6217AA2C39C5D7D20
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
