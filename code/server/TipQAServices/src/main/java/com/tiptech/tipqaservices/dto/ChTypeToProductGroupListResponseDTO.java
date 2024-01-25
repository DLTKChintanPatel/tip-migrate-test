// LINT_TAG 65CA722C87D898E429CD00511AD4B6DABE8CE1DE2F14959718CDFE9B3EE74D1E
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
