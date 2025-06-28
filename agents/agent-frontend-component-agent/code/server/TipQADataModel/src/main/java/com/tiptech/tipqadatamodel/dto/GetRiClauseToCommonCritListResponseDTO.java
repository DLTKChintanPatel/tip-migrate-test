// LINT_TAG 1878653BC963A53EC91AC51E82FCEAD8FBF8AE18079CEB25518A132F70907C0C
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
public class GetRiClauseToCommonCritListResponseDTO extends BaseDTO{
    private List<RiClauseToCommonCrit> clauseToCommonCritList;

    public List<RiClauseToCommonCrit> getClauseToCommonCritList() {
        return clauseToCommonCritList;
    }

    public void setClauseToCommonCritList(List<RiClauseToCommonCrit> clauseToCommonCritList) {
        this.clauseToCommonCritList = clauseToCommonCritList;
    }
}
