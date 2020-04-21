// LINT_TAG 38C65D694D63CD7734DD784DB5DF1961AA21958A7A3A9D73447210B7F250C3CB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RecordAssetNumberValidationRequestDTO extends BaseRequestDTO {
    private String assetInputType;
    private String assetNumber;
    private String requiredAssetNumOrFamily;
    private Long elementId;

    public Long getElementId() {
        return elementId;
    }

    public void setElementId(Long elementId) {
        this.elementId = elementId;
    }

    public String getRequiredAssetNumOrFamily() {
        return requiredAssetNumOrFamily;
    }

    public void setRequiredAssetNumOrFamily(String requiredAssetNumOrFamily) {
        this.requiredAssetNumOrFamily = requiredAssetNumOrFamily;
    }

    public String getAssetInputType() {
        return assetInputType;
    }

    public void setAssetInputType(String assetInputType) {
        this.assetInputType = assetInputType;
    }

    public String getAssetNumber() {
        return assetNumber;
    }

    public void setAssetNumber(String assetNumber) {
        this.assetNumber = assetNumber;
    }
}
