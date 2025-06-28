// LINT_TAG DECC6A5BE9D914030F01DCD1714F7374D1717A4DE3FD864556920562BECE1FC6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ClauseCodeUpdateResponseDTO extends BaseDTO {
    private GClauseCode clauseCode;
    
    public GClauseCode getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(GClauseCode clauseCode) {
        this.clauseCode = clauseCode;
    }
}
