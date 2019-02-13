// LINT_TAG 6A20DB22AC8A6DDFF94921200D074345FCBA5FF728C3FAA871333122DCF50319
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GetDerpartmentToApprovalRelationResponseDTO extends BaseDTO {

    List<GDepartmentToAprovals> relationList;
    private boolean invalidRecord;
    private boolean duplicateRecord;

    public GetDerpartmentToApprovalRelationResponseDTO() {
    }

    public List<GDepartmentToAprovals> getRelationList() {
        return relationList;
    }

    public void setRelationList(List<GDepartmentToAprovals> relationList) {
        this.relationList = relationList;
    }

    public boolean isInvalidRecord() {
        return invalidRecord;
    }

    public void setInvalidRecord(boolean invalidRecord) {
        this.invalidRecord = invalidRecord;
    }

    public boolean isDuplicateRecord() {
        return duplicateRecord;
    }

    public void setDuplicateRecord(boolean duplicateRecord) {
        this.duplicateRecord = duplicateRecord;
    }

}
