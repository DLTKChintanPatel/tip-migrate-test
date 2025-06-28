// LINT_TAG 61166DDB69AA5F6EB15C89FF7DCD2768218A78EB566BA6FCC35729C75E92BB00
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqAging;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ApqActionHistoryListResponseDTO extends BaseDTO {
    private List<ApqAging> apqAgingList;

    public List<ApqAging> getApqAgingList() {
        return apqAgingList;
    }

    public void setApqAgingList(List<ApqAging> apqAgingList) {
        this.apqAgingList = apqAgingList;
    }
}
