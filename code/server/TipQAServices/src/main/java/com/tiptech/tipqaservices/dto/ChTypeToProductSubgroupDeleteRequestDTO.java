// LINT_TAG 26D896CE1A10322F8F1B949886A3A907E4F0AA076CC33AB067A16CE77269BCA4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToProductSubgroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToProductSubgroupDeleteRequestDTO extends BaseRequestDTO{
    private ChTypeToProductSubgroup chTypeToProductSubgroup;

    public ChTypeToProductSubgroup getChTypeToProductSubgroup() {
        return chTypeToProductSubgroup;
    }

    public void setChTypeToProductSubgroup(ChTypeToProductSubgroup chTypeToProductSubgroup) {
        this.chTypeToProductSubgroup = chTypeToProductSubgroup;
    }
}
