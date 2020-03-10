// LINT_TAG ABCAEC28B2593CCDE213CC960B0B28F5A9CB09736AEC067A19CE9A2B85D39582
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.domain.MaterialExpirSupOverride;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.math.BigDecimal;
import java.util.List;


public class SaveMaterialAllocationRequestDTO extends BaseRequestDTO{
    private List<ImMaterialAllocation> materialAllocationList;
    private List<MaterialExpirSupOverride> materialExpirSupOverrides;
    private BigDecimal workingQty;
    private boolean continueClicked;
    private String partNumber;
    private List<String> serialNumbers;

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

    public void setContinueClicked(boolean continueClicked) {
        this.continueClicked = continueClicked;
    }

    public boolean isContinueClicked() {
        return continueClicked;
    }

    public BigDecimal getWorkingQty() {
        return workingQty;
    }

    public void setWorkingQty(BigDecimal workingQty) {
        this.workingQty = workingQty;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public List<String> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<String> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }
}
