// LINT_TAG 32DD935F4DF328F9695568D6645B658556A091FB8277DD10AB74BEBD8DA7A1BD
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
