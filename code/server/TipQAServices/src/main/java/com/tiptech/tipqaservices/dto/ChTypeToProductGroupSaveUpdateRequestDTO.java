// LINT_TAG FA5E08E42E5A99CC88FBE61B6A01353D0198147DE4D042D54E35610D33590E76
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
