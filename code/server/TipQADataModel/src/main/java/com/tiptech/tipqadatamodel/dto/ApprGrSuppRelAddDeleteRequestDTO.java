// LINT_TAG B77316F269EA4E7320F207743CF8B577255F6655A6A05A87053FC7D27B6B23AB
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class ApprGrSuppRelAddDeleteRequestDTO extends BaseRequestDTO {
    private List<ApprGrSuppRelRecordDTO> apprGrSuppRelRecordList;
    private String approvalGroup;

    public List<ApprGrSuppRelRecordDTO> getApprGrSuppRelRecordList() {
        return apprGrSuppRelRecordList;
    }

    public void setApprGrSuppRelRecordList(List<ApprGrSuppRelRecordDTO> apprGrSuppRelRecordList) {
        this.apprGrSuppRelRecordList = apprGrSuppRelRecordList;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }
}
