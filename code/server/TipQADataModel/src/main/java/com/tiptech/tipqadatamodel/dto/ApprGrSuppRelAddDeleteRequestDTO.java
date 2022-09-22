// LINT_TAG B2E88ABC44D513089EEF21EFCD9C8A0A50B01CCD75039FE0B042B3460FFC895F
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
