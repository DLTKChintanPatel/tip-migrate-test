// LINT_TAG A5E483656EBFA9FE37525C9FAF4041DAD149D735B932A6CDC888170995F5BF10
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
