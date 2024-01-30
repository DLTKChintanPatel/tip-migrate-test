// LINT_TAG 65C37A0A1CDE1861A0283846DAA923069330E2C0B028174A1F3A4D5E3868C7A9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class FmeTypeHistResponseDTO extends BaseDTO {
    private FmeTypeHist fmeTypeHist;

    public FmeTypeHist getFmeTypeHist() {
        return fmeTypeHist;
    }

    public void setFmeTypeHist(FmeTypeHist fmeTypeHist) {
        this.fmeTypeHist = fmeTypeHist;
    }
}
