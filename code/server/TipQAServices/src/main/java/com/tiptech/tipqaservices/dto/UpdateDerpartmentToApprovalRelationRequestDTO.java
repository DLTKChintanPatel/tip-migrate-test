// LINT_TAG 4A84CE624883A0F0D35174D93478243D88148CB00A0518EF7C1A882168C40B81
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class UpdateDerpartmentToApprovalRelationRequestDTO extends BaseRequestDTO {

    List<GDepartmentToAprovals> relationList;
    private String deptNumber;
    private boolean isNew;

    public UpdateDerpartmentToApprovalRelationRequestDTO() {
    }

    public List<GDepartmentToAprovals> getRelationList() {
        return relationList;
    }

    public void setRelationList(List<GDepartmentToAprovals> relationList) {
        this.relationList = relationList;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

}
