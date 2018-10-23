// LINT_TAG F8C690CF6EC25D9CE85E8E764F624F806CBADED37A9D12A8B2A6F4A6865B23CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GClauseCode;
import java.util.List;

/**
 *
 * @author rs
 */
public class ClauseCodeListResponseDTO extends BaseDTO{
    private List<GClauseCode> clauseCodeList;

    public List<GClauseCode> getClauseCodeList() {
        return clauseCodeList;
    }

    public void setClauseCodeList(List<GClauseCode> clauseCodeList) {
        this.clauseCodeList = clauseCodeList;
    }
}
