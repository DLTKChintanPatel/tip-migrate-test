// LINT_TAG CD25566A5469D860965ECA1CF5683A6E1FF74152C03C432DE327D1BE251FA87B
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
