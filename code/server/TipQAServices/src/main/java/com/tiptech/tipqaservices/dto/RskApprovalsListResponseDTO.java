// LINT_TAG C2C94F63F39396625D30C0C6E2F6B63B6A5081347884A42EFAAAD3744607FB05
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RskApprovalsListResponseDTO extends BaseDTO {
    private List<RskAppr> rskApprList;

    public List<RskAppr> getRskApprList() {
        return rskApprList;
    }

    public void setRskApprList(List<RskAppr> rskApprList) {
        this.rskApprList = rskApprList;
    }
}
