// LINT_TAG B14CFBE110C3CF237668953293E29390AFF9BB7EE5C266A0F559B36D8CC8D881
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
