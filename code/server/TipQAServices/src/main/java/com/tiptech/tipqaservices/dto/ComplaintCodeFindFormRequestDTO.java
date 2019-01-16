// LINT_TAG 833C2BACBCE7F714AB94976A735F45A7CBC7B1D6819D17479B2D47FA4EECD950
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ComplaintCodeFindFormRequestDTO extends BaseRequestDTO {

    private String complaintCode;
    private String complaintDesc;

    public String getComplaintCode() {
        return complaintCode;
    }

    public void setComplaintCode(String complaintCode) {
        this.complaintCode = complaintCode;
    }

    public String getComplaintDesc() {
        return complaintDesc;
    }

    public void setComplaintDesc(String complaintDesc) {
        this.complaintDesc = complaintDesc;
    }
}
