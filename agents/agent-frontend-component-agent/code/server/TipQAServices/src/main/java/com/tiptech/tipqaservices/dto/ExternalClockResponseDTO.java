// LINT_TAG A4CED79A27D3BB9A41D3627D7DEBBF3355A5198219249B55F74082AFB8F45B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ExternalClockData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ExternalClockResponseDTO extends BaseDTO {

    private ExternalClockData externalClockData;

    public ExternalClockData getExternalClockData() {
        return externalClockData;
    }

    public void setExternalClockData(ExternalClockData externalClockData) {
        this.externalClockData = externalClockData;
    }
}
