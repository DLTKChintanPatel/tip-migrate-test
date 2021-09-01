// LINT_TAG ABD339778FC8BD822C819569D73BCD8F93EE84EF915632278A880FED2AE25551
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
