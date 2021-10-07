// LINT_TAG 928830EB9DEFD489F2593CBEF620560A4F3790D5BC729CE9D38C6AADE4887F3C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmApprovalsCreateOrUpdateRequestDTO extends BaseRequestDTO {
    private CmAppr cmAppr;
    private String reassignTo;

    public CmAppr getCmAppr() {
        return cmAppr;
    }

    public void setCmAppr(CmAppr cmAppr) {
        this.cmAppr = cmAppr;
    }

    public String getReassignTo() {
        return reassignTo;
    }

    public void setReassignTo(String reassignTo) {
        this.reassignTo = reassignTo;
    }

}
