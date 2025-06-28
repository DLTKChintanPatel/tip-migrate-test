// LINT_TAG B9936CA6CDB74FF2C2A09E71F938A66624F25607613DBFB30F8237642309F823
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
