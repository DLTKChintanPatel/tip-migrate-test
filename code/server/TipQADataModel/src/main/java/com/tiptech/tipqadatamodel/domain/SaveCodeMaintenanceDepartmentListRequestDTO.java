// LINT_TAG 7C225AEDF7DAB36139CEAC3576981A47DCE45EFD40FFBA8A4DB5FEBBEAF63354
package com.tiptech.tipqadatamodel.domain;

public class SaveCodeMaintenanceDepartmentListRequestDTO {
    private GDepartments departmentRecord;
    private boolean isNew;

    public SaveCodeMaintenanceDepartmentListRequestDTO() {
    }

    public GDepartments getDepartmentRecord() {
        return departmentRecord;
    }

    public void setDepartmentRecord(GDepartments departmentRecord) {
        this.departmentRecord = departmentRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
}
