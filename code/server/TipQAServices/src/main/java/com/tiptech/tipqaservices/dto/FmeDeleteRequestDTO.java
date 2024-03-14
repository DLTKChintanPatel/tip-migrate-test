// LINT_TAG E08C46643A1E8CE2AB2FEE477F77434AFA36D0E54AD54F903ECB6ED9E9A315BC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeDeleteRequestDTO extends BaseRequestDTO {
    private long fmesn;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }
}
