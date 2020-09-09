// LINT_TAG 14E0789843C33C1FB2FE5218F9B8008A0BB9C1D20A6982913E7DCEC61AEC2750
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
