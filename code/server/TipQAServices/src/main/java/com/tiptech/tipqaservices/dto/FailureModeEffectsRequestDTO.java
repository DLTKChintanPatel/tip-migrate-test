// LINT_TAG D84D259D4A4450FFF0D415BAACCEC9AD4404A70FB4120105E61E2F01829B6EC5
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FailureModeEffectsRequestDTO extends BaseRequestDTO {

    private long fmesn;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

}
