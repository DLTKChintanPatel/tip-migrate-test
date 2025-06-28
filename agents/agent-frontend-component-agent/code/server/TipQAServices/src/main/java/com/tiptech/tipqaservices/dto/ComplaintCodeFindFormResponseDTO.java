// LINT_TAG 88D09A3080A427AD4C46127A979C2AB8DFF7F602499634C7B9F52D90C908D816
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
