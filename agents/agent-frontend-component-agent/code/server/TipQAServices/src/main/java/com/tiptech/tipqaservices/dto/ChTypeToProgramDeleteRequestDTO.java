// LINT_TAG 6969F6D71D09DEEC6A4FD9FE2AA4EB0AA355FA530B96864F0EBEAF158FDC9F19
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
