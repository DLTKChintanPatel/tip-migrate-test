// LINT_TAG 4C54CE9F26C29960FAB9B39AD5D8C1F5CE28E824AF0C2753BB42B35FF00C10C6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToProductGroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ChTypeToProductGroupSaveUpdateRequestDTO extends BaseRequestDTO {
    private List<ChTypeToProductGroup> chTypeToProductGroupList;

    public List<ChTypeToProductGroup> getChTypeToProductGroupList() {
        return chTypeToProductGroupList;
    }

    public void setChTypeToProductGroupList(List<ChTypeToProductGroup> chTypeToProductGroupList) {
        this.chTypeToProductGroupList = chTypeToProductGroupList;
    }
}
