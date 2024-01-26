// LINT_TAG 3F4C8B35F2EE001E2A4CB00ACDB6EF28702F5DAF22FAD82CC93F8DC67C658CA9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CommonBooleanResponseDTO extends BaseDTO {
    private boolean response;

    public boolean isResponse() {
        return response;
    }

    public void setResponse(boolean response) {
        this.response = response;
    }
}
