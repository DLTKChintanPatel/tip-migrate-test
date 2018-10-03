// LINT_TAG 903CAD9C79AEE353E12B2033148EDA163E92F5CA34906724F7A1C95C41FB7083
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
