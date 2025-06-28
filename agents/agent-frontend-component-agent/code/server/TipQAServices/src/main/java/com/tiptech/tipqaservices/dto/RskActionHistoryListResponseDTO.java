// LINT_TAG 61166DDB69AA5F6EB15C89FF7DCD2768218A78EB566BA6FCC35729C75E92BB00
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskAging;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RskActionHistoryListResponseDTO extends BaseDTO {
    private List<RskAging> rskAgingList;

    public List<RskAging> getRskAgingList() {
        return rskAgingList;
    }

    public void setRskAgingList(List<RskAging> rskAgingList) {
        this.rskAgingList = rskAgingList;
    }
}
