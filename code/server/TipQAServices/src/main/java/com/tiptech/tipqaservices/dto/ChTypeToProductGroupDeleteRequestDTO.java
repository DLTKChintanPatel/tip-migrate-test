// LINT_TAG E01A235C62BEEA5E5B4C1B9C1C5AACF0B62E48543250792D6470E024872510BA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToProductGroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToProductGroupDeleteRequestDTO extends BaseRequestDTO {
    private ChTypeToProductGroup chTypeToProductGroup;

    public ChTypeToProductGroup getChTypeToProductGroup() {
        return chTypeToProductGroup;
    }

    public void setChTypeToProductGroup(ChTypeToProductGroup chTypeToProductGroup) {
        this.chTypeToProductGroup = chTypeToProductGroup;
    }
}
