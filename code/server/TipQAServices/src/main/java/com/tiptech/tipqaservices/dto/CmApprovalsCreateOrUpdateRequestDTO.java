// LINT_TAG FBEA3511E46B00065DEB6058B658C119CC441E26BE7CD19C6CB4BD78C1D277D0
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
