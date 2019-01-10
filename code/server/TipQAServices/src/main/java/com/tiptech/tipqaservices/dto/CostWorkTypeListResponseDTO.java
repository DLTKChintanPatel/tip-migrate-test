// LINT_TAG 8CF9544F3DBF46E25799DD858184C1D30F9E8588921F4001C340AFA0EA7281FD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CostWorkTypeListResponseDTO extends BaseDTO{
    private List<ChCostWorkType> costWorkTypeList;

    public void setCostWorkTypeList(List<ChCostWorkType> costWorkTypeList) {
        this.costWorkTypeList = costWorkTypeList;
    }

    public List<ChCostWorkType> getCostWorkTypeList() {
        return costWorkTypeList;
    }
}
