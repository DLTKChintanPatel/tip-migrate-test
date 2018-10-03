// LINT_TAG BF5C73EC7BE7653A8DCF606139E12B4419082B66F48D5919BD1D455EEA1FD96C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TmWorkShift;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class WorkShiftFindFormResponseDTO extends BaseDTO{
    private List<TmWorkShift> workShiftList;

    public void setWorkShiftList(List<TmWorkShift> workShiftList) {
        this.workShiftList = workShiftList;
    }

    public List<TmWorkShift> getWorkShiftList() {
        return workShiftList;
    }
}
