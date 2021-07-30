// LINT_TAG E6FDEAAD86FB9E6B69E36096567D174B9AB53B28A92B4862C6B864C990213C53
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class RskApprovalsListSaveRequestDTO extends BaseRequestDTO {
    private long rsksn;
    private List<RskAppr> rskApprList;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }

    public List<RskAppr> getRskApprList() {
        return rskApprList;
    }

    public void setRskApprList(List<RskAppr> rskApprList) {
        this.rskApprList = rskApprList;
    }
}
