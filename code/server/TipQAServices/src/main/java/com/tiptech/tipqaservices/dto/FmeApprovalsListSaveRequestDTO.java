// LINT_TAG BFA03D13D7B24E52252CC62D62A1F2634A185F3E7988D9E544B43BE3C3F7363
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class FmeApprovalsListSaveRequestDTO extends BaseRequestDTO {
    private long fmesn;
    private List<FmeAppr> fmeApprList;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public List<FmeAppr> getFmeApprList() {
        return fmeApprList;
    }

    public void setFmeApprList(List<FmeAppr> fmeApprList) {
        this.fmeApprList = fmeApprList;
    }
}
