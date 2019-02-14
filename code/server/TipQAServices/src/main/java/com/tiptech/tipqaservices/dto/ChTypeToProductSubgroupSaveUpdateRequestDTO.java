// LINT_TAG 20011FA9049796F2EA96D4BB738F6BFA8F115365FB7B70FDF07D86F9E9C55402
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
