// LINT_TAG 344A85BD2D72FB8EB6976D1C19E0A8FFE4ECC68A4B1631E7E5784C40CE08637
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class RecordAssetNumberValidationRequestDTO extends BaseRequestDTO {
    private String assetInputType;
    private String assetNumber;
    private List<String> allowedAssetNumberOrFamily;
    private Long elementId;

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

}
