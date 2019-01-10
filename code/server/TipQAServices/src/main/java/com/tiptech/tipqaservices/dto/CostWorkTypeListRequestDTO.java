// LINT_TAG 19A27451BA700FC23FD491683A002BAEC961864660AC33646A4E39C7F00321D1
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
