// LINT_TAG 6BA092D0862EAD45674A24AB0F1A2A80ABF5ED3CEAF89AA376D705AB4DB9B910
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
