// LINT_TAG C4326C2638A4FF33D5F1437352303E9B3760A38A1466B9259A2871D58FFACC95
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
