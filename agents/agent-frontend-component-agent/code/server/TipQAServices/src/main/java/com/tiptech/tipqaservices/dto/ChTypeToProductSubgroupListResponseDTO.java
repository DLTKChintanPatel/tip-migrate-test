// LINT_TAG 34A696227931547B5DB28B4343BDD9E949C18D4303969CDF8D4B3694281C321D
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
