// LINT_TAG C2C94F63F39396625D30C0C6E2F6B63B6A5081347884A42EFAAAD3744607FB05
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ApqApprovalsListResponseDTO extends BaseDTO {
    private List<ApqAppr> apqApprList;

    public List<ApqAppr> getApqApprList() {
        return apqApprList;
    }

    public void setApqApprList(List<ApqAppr> apqApprList) {
        this.apqApprList = apqApprList;
    }
}
