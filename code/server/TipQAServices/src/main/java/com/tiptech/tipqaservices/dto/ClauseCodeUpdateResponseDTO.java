// LINT_TAG BC22F03D4C89DDAD0B42B70AA6CE28503AAEA27406F1C5AAA604F00C0BB46EC0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class ClauseCodeUpdateResponseDTO extends BaseDTO {
    private GClauseCode clauseCode;
    
    public GClauseCode getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(GClauseCode clauseCode) {
        this.clauseCode = clauseCode;
    }
}
