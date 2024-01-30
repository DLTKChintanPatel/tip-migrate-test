// LINT_TAG E6FDEAAD86FB9E6B69E36096567D174B9AB53B28A92B4862C6B864C990213C53
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ApqApprovalsListSaveRequestDTO extends BaseRequestDTO {
    private long apqsn;
    private List<ApqAppr> apqApprList;

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }

    public List<ApqAppr> getApqApprList() {
        return apqApprList;
    }

    public void setApqApprList(List<ApqAppr> apqApprList) {
        this.apqApprList = apqApprList;
    }
}
