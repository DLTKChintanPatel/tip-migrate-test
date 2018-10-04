// LINT_TAG A5D650EB4251F19E8C0DBC39938E0D82584AFE7E7CB0E837D8226DAC294AEDE7
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class CodeMaintenanceWorkShiftResponseDTO extends BaseDTO{
    private List<TmWorkShift> workShiftList;

    public List<TmWorkShift> getWorkShiftList() {
        return workShiftList;
    }

    public void setWorkShiftList(List<TmWorkShift> workShiftList) {
        this.workShiftList = workShiftList;
    }

    public CodeMaintenanceWorkShiftResponseDTO() {
    }
}
