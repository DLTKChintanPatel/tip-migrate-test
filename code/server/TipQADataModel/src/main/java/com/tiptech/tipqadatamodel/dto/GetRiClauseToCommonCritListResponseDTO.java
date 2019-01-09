// LINT_TAG 605F699ED9BDFFC9730C0D18FC1A79A7004DC8CD59FECA18F4B57B21DF42022F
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
