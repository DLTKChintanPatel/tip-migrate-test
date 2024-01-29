// LINT_TAG 16349D467AFA90C53E4ED8B738DF5B629D28559FF33917451EA416C0B506E5BA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ApqApprovalsCreateOrUpdateResponseDTO extends BaseDTO {
    private List<ApqAppr> apqApprList;
    private ApqRecord apqRecord;

    public List<ApqAppr> getApqApprList() {
        return apqApprList;
    }

    public void setApqApprList(List<ApqAppr> apqApprList) {
        this.apqApprList = apqApprList;
    }

    public ApqRecord getApqRecord() {
        return apqRecord;
    }

    public void setApqRecord(ApqRecord apqRecord) {
        this.apqRecord = apqRecord;
    }
}
