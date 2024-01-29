// LINT_TAG 62D177CC466377BE681D273DC52D00550A9F3F93C5CEC72D31E8CA6AF7D37B31
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class RecordAssetNumberValidationRequestDTO extends BaseRequestDTO {
    private String assetInputType;
    private String assetNumber;
    private List<String> allowedAssetNumberOrFamily;
    private Long elementId;
    private String subElementId;

    public Long getElementId() {
        return elementId;
    }

    public void setElementId(Long elementId) {
        this.elementId = elementId;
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

    public List<String> getAllowedAssetNumberOrFamily() {
        return allowedAssetNumberOrFamily;
    }

    public void setAllowedAssetNumberOrFamily(List<String> allowedAssetNumberOrFamily) {
        this.allowedAssetNumberOrFamily = allowedAssetNumberOrFamily;
    }

    public String getSubElementId() {
        return subElementId;
    }

    public void setSubElementId(String subElementId) {
        this.subElementId = subElementId;
    }
}
