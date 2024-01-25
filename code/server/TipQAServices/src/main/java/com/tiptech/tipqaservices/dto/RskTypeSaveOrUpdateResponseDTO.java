// LINT_TAG DA0B72EC0779D651DD5B6BD615257B47DEED678270F3158BAD649ACFB97396F4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class RskTypeSaveOrUpdateResponseDTO extends BaseDTO {
    private RskType rskType;

    public RskType getRskType() {
        return rskType;
    }

    public void setRskType(RskType rskType) {
        this.rskType = rskType;
    }
}
