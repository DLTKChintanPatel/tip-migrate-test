// LINT_TAG 86D2EE731E89DB1BE23B427A6784F417BCEE7D725BC2BC4C1111034BD1BE1990
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToProductSubgroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ChTypeToProductSubgroupSaveUpdateRequestDTO extends BaseRequestDTO {
    private List<ChTypeToProductSubgroup> chTypeToProductSubgroupList;

    public List<ChTypeToProductSubgroup> getChTypeToProductSubgroupList() {
        return chTypeToProductSubgroupList;
    }

    public void setChTypeToProductSubgroupList(List<ChTypeToProductSubgroup> chTypeToProductSubgroupList) {
        this.chTypeToProductSubgroupList = chTypeToProductSubgroupList;
    }
}
