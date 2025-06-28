// LINT_TAG 3AD8666ECD00EEC28DBF7400185E1AED9A747823CE05CD55227E619705F312C6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeApprovalsCreateOrUpdateRequestDTO extends BaseRequestDTO {
    private FmeAppr fmeAppr;
    private String reassignTo;

    public FmeAppr getFmeAppr() {
        return fmeAppr;
    }

    public void setFmeAppr(FmeAppr fmeAppr) {
        this.fmeAppr = fmeAppr;
    }

    public String getReassignTo() {
        return reassignTo;
    }

    public void setReassignTo(String reassignTo) {
        this.reassignTo = reassignTo;
    }
}
