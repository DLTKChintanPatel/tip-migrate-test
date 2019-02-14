// LINT_TAG AEFEA0D13AE8E903BD03375D15BD1C145E7FB90D34F825FAE621D45B1A0001F8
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
