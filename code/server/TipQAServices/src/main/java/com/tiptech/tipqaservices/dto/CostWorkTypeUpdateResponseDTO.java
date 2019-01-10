// LINT_TAG C9880C9251050A9CC611194CACFE32EF1F1B085B7600FCAECD9809AD1F327802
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
