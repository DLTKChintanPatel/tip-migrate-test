// LINT_TAG D1C47338389E03E66801913642D2C32CBB4269B5AFD70A408067DC2258CCDFC3
package com.tiptech.tipqadatamodel.domain;

public class SaveCodeMaintenanceDepartmentListRequestDTO {
    private GDepartments departmentRecord;
    private boolean isNew;
    private boolean isReactivating;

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

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
