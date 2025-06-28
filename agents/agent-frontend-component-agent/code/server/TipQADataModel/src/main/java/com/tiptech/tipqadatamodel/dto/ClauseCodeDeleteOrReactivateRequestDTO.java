// LINT_TAG 6338B2904AEC443F21D9BEFCE75AFCB95CE0E19A1B526B30AA2C8F1AB6AA71AB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class ClauseCodeDeleteOrReactivateRequestDTO extends BaseRequestDTO {

    private String clauseCode;
    private boolean reactivate;

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    public boolean isReactivate() {
        return reactivate;
    }

    public void setReactivate(boolean reactivate) {
        this.reactivate = reactivate;
    }
}
