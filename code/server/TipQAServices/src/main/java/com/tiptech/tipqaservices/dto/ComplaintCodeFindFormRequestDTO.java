// LINT_TAG 4836D65AD42A9877CB2C4323EDBF0CF8D2467CED83EC2E601E6A42677B214E6D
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
