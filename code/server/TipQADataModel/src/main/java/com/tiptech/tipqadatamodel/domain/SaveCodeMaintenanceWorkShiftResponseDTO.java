// LINT_TAG F396563CC5ECB319601F0BAE7E4F884CAFAE9911E6C2A92799AE6A379C736FB5
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SaveCodeMaintenanceWorkShiftResponseDTO extends BaseDTO{
    private TmWorkShift workShiftRecord;

    public TmWorkShift getWorkShiftRecord() {
        return workShiftRecord;
    }

    public void setWorkShiftRecord(TmWorkShift workShiftRecord) {
        this.workShiftRecord = workShiftRecord;
    }

    public SaveCodeMaintenanceWorkShiftResponseDTO() {
    }
}
