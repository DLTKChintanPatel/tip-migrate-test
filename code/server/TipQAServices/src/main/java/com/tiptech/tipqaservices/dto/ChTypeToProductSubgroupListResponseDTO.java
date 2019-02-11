// LINT_TAG D2FC0897F5A36659D2CB88DE88D3493C870FB75D2F868B70F1F1C5463D93BB0C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToProductSubgroupDTO;

import java.util.List;

public class ChTypeToProductSubgroupListResponseDTO extends BaseDTO {
    private List<ChTypeToProductSubgroupDTO> chTypeToProductSubgroupList;

    public List<ChTypeToProductSubgroupDTO> getChTypeToProductSubgroupList() {
        return chTypeToProductSubgroupList;
    }

    public void setChTypeToProductSubgroupList(List<ChTypeToProductSubgroupDTO> chTypeToProductSubgroupList) {
        this.chTypeToProductSubgroupList = chTypeToProductSubgroupList;
    }
}
