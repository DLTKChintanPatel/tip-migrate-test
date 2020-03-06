// LINT_TAG A97033005A5BCB60CB18AF703AC1415488F66EECF0A2B613293CF98BB6362642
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
