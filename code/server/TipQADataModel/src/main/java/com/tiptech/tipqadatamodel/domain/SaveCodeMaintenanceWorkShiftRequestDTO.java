// LINT_TAG 18E26BD3054C9CE047DFD9B054B53EFC84A175AFC9B8EAB0D41537EAF9BBC2DD
package com.tiptech.tipqadatamodel.domain;

public class SaveCodeMaintenanceWorkShiftRequestDTO {
    private TmWorkShift workShiftRecord;
    private boolean isNew;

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
    
}
