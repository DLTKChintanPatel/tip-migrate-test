// LINT_TAG 6D8B6708FC1D535D1987572145D2734A019C4389A9489197BFCF94F8C9FB6FA1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GDepartmentToAprovalRelationsDetailsDTO;
import java.util.List;

public class GetDerpartmentToApprovalRelationResponseDTO extends BaseDTO {

    List<GDepartmentToAprovalRelationsDetailsDTO> relationList;
    private boolean invalidRecord;
    private boolean duplicateRecord;

    public GetDerpartmentToApprovalRelationResponseDTO() {
    }

    public List<GDepartmentToAprovalRelationsDetailsDTO> getRelationList() {
        return relationList;
    }

    public void setRelationList(List<GDepartmentToAprovalRelationsDetailsDTO> relationList) {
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
