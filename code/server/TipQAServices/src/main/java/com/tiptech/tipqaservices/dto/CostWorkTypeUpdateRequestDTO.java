// LINT_TAG 1AB337C00D2547795BC502744FA85F6515FF36D2E87E078C4A0D52A9302C7D1B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class CostWorkTypeUpdateRequestDTO extends BaseRequestDTO{
    private ChCostWorkType costWorkType;
    private boolean isNew;
    private boolean isReactivating;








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

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}
}
