// LINT_TAG 1C3D8FDE5A30CB79A470AA451F46BA341C3A3BAD08754557DDBABCAF26011022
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
