// LINT_TAG F8B493CDF3867453A6C6B0919F912F3588D3B3E1EF584E2EA5D696A0F557426E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class CostWorkTypeUpdateResponseDTO  extends BaseDTO{
    private ChCostWorkType costWorkType;

    public void setCostWorkType(ChCostWorkType costWorkType) {
        this.costWorkType = costWorkType;
    }

    public ChCostWorkType getCostWorkType() {
        return costWorkType;
    }
}
