// LINT_TAG CEC84571559C63E124BFA6F05EC4956DB2DDBB8B67C35B8377991A330064A23D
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

    @Override
    public String toString() {
        return "ClauseCodeListResponseDTO{" + "clauseCodeList=" + clauseCodeList + '}';
    }
    
}
