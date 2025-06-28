// LINT_TAG FD985B0419EFACED1D8F735B428DC652C06C42B871746F0B9E70BA091B09D41B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class CostWorkTypeListRequestDTO extends BaseRequestDTO{
    private ChCostWorkType costWorkType;

    public void setCostWorkType(ChCostWorkType costWorkType) {
        this.costWorkType = costWorkType;
    }

    public ChCostWorkType getCostWorkType() {
        return costWorkType;
    }
}
