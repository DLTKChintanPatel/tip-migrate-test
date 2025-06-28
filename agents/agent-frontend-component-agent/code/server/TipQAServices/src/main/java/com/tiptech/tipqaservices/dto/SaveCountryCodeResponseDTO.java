// LINT_TAG 28EEFE45A11F8970FF87B9EE44C7D6EFBB492498467F03E2C4CD0793918CCDD7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCountryCode;


public class SaveCountryCodeResponseDTO extends SuccessDTO{
    private GCountryCode gCountryCode;

    public void setgCountryCode(GCountryCode gCountryCode) {
        this.gCountryCode = gCountryCode;
    }

    public GCountryCode getgCountryCode() {
        return gCountryCode;
    }
}
