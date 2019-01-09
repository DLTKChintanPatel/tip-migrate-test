// LINT_TAG 75AA5689B9DC39A847875CB42AD31FBC4A7DC43AEF288D63398C5947604CECFF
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
