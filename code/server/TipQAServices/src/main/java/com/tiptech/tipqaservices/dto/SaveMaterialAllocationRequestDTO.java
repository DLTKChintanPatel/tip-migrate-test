// LINT_TAG 754416BF2A25181CC0E231FF703D9BC05CD7F31482843A6A6F53D5C2425F40E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.domain.MaterialExpirSupOverride;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.math.BigDecimal;
import java.util.List;


public class SaveMaterialAllocationRequestDTO extends BaseRequestDTO{
    private List<ImMaterialAllocation> materialAllocationList;
    private List<MaterialExpirSupOverride> materialExpirSupOverrides;
    private BigDecimal transactionQuantity;
    private boolean continueClicked;

    public void setMaterialAllocationList(List<ImMaterialAllocation> materialAllocationList) {
        this.materialAllocationList = materialAllocationList;
    }

    public List<ImMaterialAllocation> getMaterialAllocationList() {
        return materialAllocationList;
    }

    public List<MaterialExpirSupOverride> getMaterialExpirSupOverrides() {
        return materialExpirSupOverrides;
    }

    public void setMaterialExpirSupOverrides(List<MaterialExpirSupOverride> materialExpirSupOverrides) {
        this.materialExpirSupOverrides = materialExpirSupOverrides;
    }

    public void setTransactionQuantity(BigDecimal transactionQuantity) {
        this.transactionQuantity = transactionQuantity;
    }

    public BigDecimal getTransactionQuantity() {
        return transactionQuantity;
    }

    public void setContinueClicked(boolean continueClicked) {
        this.continueClicked = continueClicked;
    }

    public boolean isContinueClicked() {
        return continueClicked;
    }
}
