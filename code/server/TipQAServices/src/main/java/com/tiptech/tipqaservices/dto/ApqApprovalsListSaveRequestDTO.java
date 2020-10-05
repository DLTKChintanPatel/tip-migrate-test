// LINT_TAG 1BAAD7427782FA57C3182AB22B4471436DD5B7A2990FEF6D88EAB156B8FC2800
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ApqApprovalsListSaveRequestDTO extends BaseRequestDTO {
    private List<ApqAppr> apqApprList;

    public List<ApqAppr> getApqApprList() {
        return apqApprList;
    }

    public void setApqApprList(List<ApqAppr> apqApprList) {
        this.apqApprList = apqApprList;
    }
}
