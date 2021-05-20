// LINT_TAG 4BFBAA6396E4685A5A7F4DB977DBC82B5A944CFB95F6A172C715C10918947AE6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeApprovalsCreateOrUpdateResponseDTO extends BaseDTO {
    private List<FmeAppr> fmeApprList;
    private FmeRecord fmeRecord;

    public List<FmeAppr> getFmeApprList() {
        return fmeApprList;
    }

    public void setFmeApprList(List<FmeAppr> fmeApprList) {
        this.fmeApprList = fmeApprList;
    }

    public FmeRecord getFmeRecord() {
        return fmeRecord;
    }

    public void setFmeRecord(FmeRecord fmeRecord) {
        this.fmeRecord = fmeRecord;
    }
}
