// LINT_TAG 7CD2E556F0C93F27310D959EA3983A8512994687F5A25EA68722B36799B31C38
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCountryCode;


public class SaveCountryCodeRequestDTO {
    private GCountryCode gCountryCode;

    public void setgCountryCode(GCountryCode gCountryCode) {
        this.gCountryCode = gCountryCode;
    }

    public GCountryCode getgCountryCode() {
        return gCountryCode;
    }
}
