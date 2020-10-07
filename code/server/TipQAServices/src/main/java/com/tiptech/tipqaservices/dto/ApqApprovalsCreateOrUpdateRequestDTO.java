// LINT_TAG FA863A0A63196B3D87DBE5B1457F065B84BDE5F7DCDEBF03B9A8EA4D26C1004
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqApprovalsCreateOrUpdateRequestDTO extends BaseRequestDTO {
    private ApqAppr apqAppr;
    private String reassignTo;

    public ApqAppr getApqAppr() {
        return apqAppr;
    }

    public void setApqAppr(ApqAppr apqAppr) {
        this.apqAppr = apqAppr;
    }

    public String getReassignTo() {
        return reassignTo;
    }

    public void setReassignTo(String reassignTo) {
        this.reassignTo = reassignTo;
    }
}
