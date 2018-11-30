// LINT_TAG AD19A16C37D08C7BA39764E8DD1E39D2D1EDFB24F78960E6BC3B59539886543A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class ClauseCodeDeleteOrReactivateRequestDTO extends BaseRequestDTO {

    private String clauseCode;

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }
    
}
