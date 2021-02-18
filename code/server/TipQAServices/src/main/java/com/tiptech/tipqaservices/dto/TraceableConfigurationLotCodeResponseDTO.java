// LINT_TAG 93B50E9E70656AF5324ABC4BDC6FA6C4392E995597C4CC10329046FEBB5CB7F0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TraceableConfigurationLotCodeResponseDTO extends BaseDTO {

    private List<String> lotCodes;

    public List<String> getLotCodes() {
        return lotCodes;
    }

    public void setLotCodes(List<String> lotCodes) {
        this.lotCodes = lotCodes;
    }
    
}
