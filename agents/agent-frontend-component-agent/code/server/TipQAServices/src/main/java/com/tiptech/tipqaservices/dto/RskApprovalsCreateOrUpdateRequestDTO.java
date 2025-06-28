// LINT_TAG FA863A0A63196B3D87DBE5B1457F065B84BDE5F7DCDEBF03B9A8EA4D26C1004
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskApprovalsCreateOrUpdateRequestDTO extends BaseRequestDTO {
    private RskAppr rskAppr;
    private String reassignTo;

    public RskAppr getRskAppr() {
        return rskAppr;
    }

    public void setRskAppr(RskAppr rskAppr) {
        this.rskAppr = rskAppr;
    }

    public String getReassignTo() {
        return reassignTo;
    }

    public void setReassignTo(String reassignTo) {
        this.reassignTo = reassignTo;
    }
}
