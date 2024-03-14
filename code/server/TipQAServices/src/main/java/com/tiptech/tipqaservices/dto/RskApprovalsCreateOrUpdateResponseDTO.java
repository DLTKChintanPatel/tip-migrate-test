// LINT_TAG 16349D467AFA90C53E4ED8B738DF5B629D28559FF33917451EA416C0B506E5BA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RskApprovalsCreateOrUpdateResponseDTO extends BaseDTO {
    private List<RskAppr> rskApprList;
    private RskRecord rskRecord;

    public List<RskAppr> getRskApprList() {
        return rskApprList;
    }

    public void setRskApprList(List<RskAppr> rskApprList) {
        this.rskApprList = rskApprList;
    }

    public RskRecord getRskRecord() {
        return rskRecord;
    }

    public void setRskRecord(RskRecord rskRecord) {
        this.rskRecord = rskRecord;
    }
}
