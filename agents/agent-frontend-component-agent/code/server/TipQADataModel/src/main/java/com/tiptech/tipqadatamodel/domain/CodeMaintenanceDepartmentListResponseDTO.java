// LINT_TAG D5F1F1966697813CF5E1C52C5438B06EEDF1A74351F9144A2942E1D4F25E0FBD
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class CodeMaintenanceDepartmentListResponseDTO extends BaseDTO{
    private List<GDepartments> departmentList;

    public CodeMaintenanceDepartmentListResponseDTO() {
    }

    public List<GDepartments> getDepartmentList() {
        return departmentList;
    }

    public void setDepartmentList(List<GDepartments> departmentList) {
        this.departmentList = departmentList;
    }
    
}
