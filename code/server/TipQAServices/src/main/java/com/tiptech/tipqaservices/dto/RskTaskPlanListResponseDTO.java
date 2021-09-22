// LINT_TAG 78D4E34A738BF9F30AEC15D0E341B210D8D95E38E2CE1F8C208D5FB02BE92926
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskTaskPlanDTO;

import java.util.List;

public class RskTaskPlanListResponseDTO extends BaseDTO {

    private List<RskTaskPlanDTO> rskTaskPlanList;

    public List<RskTaskPlanDTO> getRskTaskPlanList() {
        return rskTaskPlanList;
    }

    public void setRskTaskPlanList(List<RskTaskPlanDTO> rskTaskPlanList) {
        this.rskTaskPlanList = rskTaskPlanList;
    }
}
