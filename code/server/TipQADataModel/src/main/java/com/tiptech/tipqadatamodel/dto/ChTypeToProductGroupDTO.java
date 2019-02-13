// LINT_TAG 35B12E73D49FBD76E7C14A008691E84B02A195B739C5D05525AC8000D9064B70
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToProductGroup;
import org.springframework.beans.BeanUtils;

public class ChTypeToProductGroupDTO extends ChTypeToProductGroup {
    private String description;

    public ChTypeToProductGroupDTO(ChTypeToProductGroup chTypeToProductGroup, String description) {
        BeanUtils.copyProperties(chTypeToProductGroup, this);
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
