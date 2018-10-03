// LINT_TAG 1E25DF2BC72478C3E7FE0B685A125785C8DD9C0FE256008B5B03CC1523446D6F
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
