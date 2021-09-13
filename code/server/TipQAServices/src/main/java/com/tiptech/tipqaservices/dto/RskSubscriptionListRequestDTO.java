// LINT_TAG FD977C9147FED81369E82B1ABC30540DEFCE06254EBCFD2A265041183FA6FFE2

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskSubscriptionListRequestDTO extends BaseRequestDTO{
    private Long rsksn;

    public Long getRsksn() {
        return rsksn;
    }

    public void setRsksn(Long rsksn) {
        this.rsksn = rsksn;
    }
}
