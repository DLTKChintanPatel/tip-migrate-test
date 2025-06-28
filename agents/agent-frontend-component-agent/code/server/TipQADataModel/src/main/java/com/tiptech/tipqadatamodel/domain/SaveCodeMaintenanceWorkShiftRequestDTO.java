// LINT_TAG 6DFB3DEC3C07337C677EAEE2AC99134BC71795C6E0C18B545CBC5FDAD987D4B6
package com.tiptech.tipqadatamodel.domain;

public class SaveCodeMaintenanceWorkShiftRequestDTO {
    private TmWorkShift workShiftRecord;
    private boolean isNew;
    private boolean reactivate;

    public TmWorkShift getWorkShiftRecord() {
        return workShiftRecord;
    }

    public void setWorkShiftRecord(TmWorkShift workShiftRecord) {
        this.workShiftRecord = workShiftRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public SaveCodeMaintenanceWorkShiftRequestDTO() {
    }

    public boolean isReactivate() {
        return reactivate;
    }

    public void setReactivate(boolean reactivate) {
        this.reactivate = reactivate;
    }
}
