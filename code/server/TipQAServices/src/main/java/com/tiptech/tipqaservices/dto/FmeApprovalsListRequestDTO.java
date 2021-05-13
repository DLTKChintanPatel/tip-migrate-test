// LINT_TAG 37E6E0AAC8F93095098FF8C3F4362822BB1A5674F8A5B7C6958D0A30AB5CCC77
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeApprovalsListRequestDTO extends BaseRequestDTO  {
    private Long fmesn;

    public Long getFmesn() {
        return fmesn;
    }

    public void setFmesn(Long fmesn) {
        this.fmesn = fmesn;
    }
}
