// LINT_TAG CEC93E192B313863AB8F21712CF169D042319F4D1DF215DB0A6BE2B0126DEDBE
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
