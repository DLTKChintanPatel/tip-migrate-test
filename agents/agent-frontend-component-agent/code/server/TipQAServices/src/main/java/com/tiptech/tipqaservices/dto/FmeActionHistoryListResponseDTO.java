// LINT_TAG FCED3B9C9736E9C96332B6ECD91D5080C3E8B90C2B10E66FD4EFA1149353320C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeAging;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeActionHistoryListResponseDTO extends BaseDTO {
    private List<FmeAging> fmeAgingList;

    public List<FmeAging> getFmeAgingList() {
        return fmeAgingList;
    }

    public void setFmeAgingList(List<FmeAging> fmeAgingList) {
        this.fmeAgingList = fmeAgingList;
    }
}
