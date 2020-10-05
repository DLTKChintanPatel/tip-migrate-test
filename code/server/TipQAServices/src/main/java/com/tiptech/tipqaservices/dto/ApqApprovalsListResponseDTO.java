// LINT_TAG B7404C5FEB351346CB9D7A350E0883689AF9AAE7885AE1A9D5129FB561B59349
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
