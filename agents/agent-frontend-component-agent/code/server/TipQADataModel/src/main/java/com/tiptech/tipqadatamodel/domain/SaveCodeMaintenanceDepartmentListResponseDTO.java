// LINT_TAG C84F0F98ACC1E0628581DE6CB933E32E48AA308E4A7A6F4D5EC42C52CFC75A43
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SaveCodeMaintenanceDepartmentListResponseDTO extends BaseDTO{
    private GDepartments departmentRecord;

    public SaveCodeMaintenanceDepartmentListResponseDTO() {
    }

    public GDepartments getDepartmentRecord() {
        return departmentRecord;
    }

    public void setDepartmentRecord(GDepartments departmentRecord) {
        this.departmentRecord = departmentRecord;
    }
    
}
