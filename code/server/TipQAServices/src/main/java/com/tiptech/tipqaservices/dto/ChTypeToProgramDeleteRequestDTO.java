// LINT_TAG 35B8D539CD450EB1909E53E1429EB11D0CA37755F6E3C246E404922D161E7444
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToProgramDeleteRequestDTO extends BaseRequestDTO {
    ChTypeToProgramCode chTypeToProgram;

    public ChTypeToProgramCode getChTypeToProgram() {
        return chTypeToProgram;
    }

    public void setChTypeToProgram(ChTypeToProgramCode chTypeToProgram) {
        this.chTypeToProgram = chTypeToProgram;
    }
}
