// LINT_TAG D788F71FC6461D61EB82CBB9CEE37858388A5AC364182DF0C194F891B6FE6D77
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
