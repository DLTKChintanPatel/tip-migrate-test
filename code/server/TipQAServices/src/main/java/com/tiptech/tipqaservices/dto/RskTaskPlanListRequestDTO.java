// LINT_TAG 4EAA279A1CB85BC69019939BC2CD4EB7D542284F9301B90A32B7D419ED4AA06D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskTaskPlanListRequestDTO extends BaseRequestDTO {
    private long rsksn;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }
}
