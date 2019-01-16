// LINT_TAG 17F945797DE1A95B5B7ADB6ADD4E38E11EB0405862067612E547742CA64CF584
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class ComplaintCodeFindFormResponseDTO extends BaseDTO {

    private List<GComplaintCode> complaintRecordList;

    public List<GComplaintCode> getComplaintRecordList() {
        return complaintRecordList;
    }

    public void setComplaintRecordList(List<GComplaintCode> complaintRecordList) {
        this.complaintRecordList = complaintRecordList;
    }
}
