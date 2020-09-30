// LINT_TAG 2C24EA486B9FCEF8CA076561DD64398B7AB3CC53799E98A7DBED7B68FB48DCDE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ApqTypeHistResponseDTO extends BaseDTO {
    private ApqTypeHist apqTypeHist;

    public ApqTypeHist getApqTypeHist() {
        return apqTypeHist;
    }

    public void setApqTypeHist(ApqTypeHist apqTypeHist) {
        this.apqTypeHist = apqTypeHist;
    }
}
