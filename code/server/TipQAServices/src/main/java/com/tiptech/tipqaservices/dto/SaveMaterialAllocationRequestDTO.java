// LINT_TAG C93CBAB3A2B54AADD1EA579A214AF7F7D08771B5BE72A584057CB6091724C04
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.domain.MaterialExpirSupOverride;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;


public class SaveMaterialAllocationRequestDTO extends BaseRequestDTO{
    private List<ImMaterialAllocation> materialAllocationList;
    private List<MaterialExpirSupOverride> materialExpirSupOverrides;
    private long transactionQuantity;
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

    public void setTransactionQuantity(long transactionQuantity) {
        this.transactionQuantity = transactionQuantity;
    }

    public long getTransactionQuantity() {
        return transactionQuantity;
    }

    public void setContinueClicked(boolean continueClicked) {
        this.continueClicked = continueClicked;
    }

    public boolean isContinueClicked() {
        return continueClicked;
    }
}
