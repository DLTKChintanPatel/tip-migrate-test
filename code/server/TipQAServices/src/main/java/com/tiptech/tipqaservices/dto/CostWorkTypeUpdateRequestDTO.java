// LINT_TAG 7757EF26837204CAD9E69C4B95227670EDD63F3D12E2E1932AC5D309D4943C6E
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
