// LINT_TAG 8A9535B6F0E13E35C0ACC6302F3BE376CEAC2094BE0C4723A6D92A4C29BDF97A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmAging;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmActionHistoryListResponseDTO extends BaseDTO {
    private List<CmAging> cmAgingList;

    public List<CmAging> getCmAgingList() {
        return cmAgingList;
    }

    public void setCmAgingList(List<CmAging> cmAgingList) {
        this.cmAgingList = cmAgingList;
    }
}
