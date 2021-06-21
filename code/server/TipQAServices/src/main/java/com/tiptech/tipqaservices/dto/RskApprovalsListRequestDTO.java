// LINT_TAG A388913A4BAE1A462E27974DF0452C5FB25A8E7BF75DF5732E30D4CD40AB318C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskApprovalsListRequestDTO extends BaseRequestDTO  {
    private Long rsksn;

    public Long getRsksn() {
        return rsksn;
    }

    public void setRsksn(Long rsksn) {
        this.rsksn = rsksn;
    }
}
