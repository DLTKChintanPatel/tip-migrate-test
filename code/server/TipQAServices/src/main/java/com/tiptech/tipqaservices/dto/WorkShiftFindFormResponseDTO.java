// LINT_TAG 50BEBA89A735585DA4001B2C84C78ECB9B92BE6696BCBA88017EC389619D9C74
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
