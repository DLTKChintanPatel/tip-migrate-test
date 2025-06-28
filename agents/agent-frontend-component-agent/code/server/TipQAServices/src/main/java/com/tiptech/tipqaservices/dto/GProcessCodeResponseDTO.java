// LINT_TAG D064AFE7442CDF68AE3C1AC34B309971525076F426DA05D20A415B00B44D1C4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class GProcessCodeResponseDTO extends BaseDTO {
    private GProcessCodes processCode;

    public GProcessCodes getProcessCode() {
        return processCode;
    }

    public void setProcessCode(GProcessCodes processCode) {
        this.processCode = processCode;
    }
}
