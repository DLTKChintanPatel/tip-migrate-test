// LINT_TAG 41D0832E45CF3851654E23055C4374A1695F9A45EB544999CC614EA708A24E37
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToProductGroupDTO;

import java.util.List;

public class ChTypeToProductGroupListResponseDTO extends BaseDTO {
    private List<ChTypeToProductGroupDTO> chTypeToProductGroupList;

    public List<ChTypeToProductGroupDTO> getChTypeToProductGroupList() {
        return chTypeToProductGroupList;
    }

    public void setChTypeToProductGroupList(List<ChTypeToProductGroupDTO> chTypeToProductGroupList) {
        this.chTypeToProductGroupList = chTypeToProductGroupList;
    }
}
