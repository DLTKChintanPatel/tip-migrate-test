// LINT_TAG B68235072C37ACD247F7A4E9F536A0F2C6FAEFFABE0ACAA03237E5BF7304D1E1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanDTO;

import java.util.List;

public class FmeTaskPlanListResponseDTO extends BaseDTO {

    private List<FmeTaskPlanDTO> fmeTaskPlanList;

    public List<FmeTaskPlanDTO> getFmeTaskPlanList() {
        return fmeTaskPlanList;
    }

    public void setFmeTaskPlanList(List<FmeTaskPlanDTO> fmeTaskPlanList) {
        this.fmeTaskPlanList = fmeTaskPlanList;
    }
}
