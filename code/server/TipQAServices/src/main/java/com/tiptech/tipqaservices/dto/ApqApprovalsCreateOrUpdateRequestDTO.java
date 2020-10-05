// LINT_TAG 8BF879D5E90387B6AA1CE7049657CA09EBB755023C28603F8E5A4D119AEC3BDA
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
