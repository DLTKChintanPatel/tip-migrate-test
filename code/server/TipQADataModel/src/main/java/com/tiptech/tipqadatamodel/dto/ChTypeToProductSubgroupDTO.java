// LINT_TAG 795C12AF9FF2BB202FB522D7EF750179009BE1F90F63436F56F0FA8A6906C724
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToProductSubgroup;
import org.springframework.beans.BeanUtils;

public class ChTypeToProductSubgroupDTO extends ChTypeToProductSubgroup {
    private String description;

    public ChTypeToProductSubgroupDTO(ChTypeToProductSubgroup chTypeToProductSubgroup, String description) {
        BeanUtils.copyProperties(chTypeToProductSubgroup, this);
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
