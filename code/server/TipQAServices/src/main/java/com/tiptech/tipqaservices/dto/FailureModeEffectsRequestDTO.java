// LINT_TAG 8F819A25F7D1DF314503A66D9BB9CC6F85CDF47BC02DA9374160F6133591FB1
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
