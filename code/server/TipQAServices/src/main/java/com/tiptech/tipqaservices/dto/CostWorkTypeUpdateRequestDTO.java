// LINT_TAG 1F973FEB59B6493C2E12B0D345735F960B2ECEE6D017D0ACEE7D20F5FDAC98B1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class CostWorkTypeUpdateRequestDTO extends BaseRequestDTO{
    private ChCostWorkType costWorkType;
    private boolean isNew;

    public void setCostWorkType(ChCostWorkType costWorkType) {
        this.costWorkType = costWorkType;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public ChCostWorkType getCostWorkType() {
        return costWorkType;
    }

    public boolean isIsNew() {
        return isNew;
    }
}
