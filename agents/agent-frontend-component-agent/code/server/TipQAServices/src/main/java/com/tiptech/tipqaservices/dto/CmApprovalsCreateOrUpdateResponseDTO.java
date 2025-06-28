// LINT_TAG BEB7C3CE44C3AA9AB23701B34F6E345F6CC61B2B7E94C9C047F1A5A1799EAE43
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmApprovalsCreateOrUpdateResponseDTO extends BaseDTO {
    private List<CmAppr> cmApprList;
    private CmRecord cmRecord;

    public List<CmAppr> getCmApprList() {
        return cmApprList;
    }

    public void setCmApprList(List<CmAppr> cmApprList) {
        this.cmApprList = cmApprList;
    }

    public CmRecord getCmRecord() {
        return cmRecord;
    }

    public void setCmRecord(CmRecord cmRecord) {
        this.cmRecord = cmRecord;
    }

}
