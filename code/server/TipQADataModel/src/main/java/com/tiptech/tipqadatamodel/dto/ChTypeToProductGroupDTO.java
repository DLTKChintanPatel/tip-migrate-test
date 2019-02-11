// LINT_TAG B2EB689F467C118FEFAA328439C1EF15D1B480D57DDF269FEABE5A5A6629A25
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
