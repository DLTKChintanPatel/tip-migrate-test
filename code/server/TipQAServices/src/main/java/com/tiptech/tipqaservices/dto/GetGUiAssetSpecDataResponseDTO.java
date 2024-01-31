// LINT_TAG 2D78444685D573350DE18C07F3FC177AC65D3505FD91A2EF8E2FA68303421FD5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class GetGUiAssetSpecDataResponseDTO extends BaseDTO {
    private List<GUiAssetSpecData> assetSpecData;

    public List<GUiAssetSpecData> getAssetSpecData() {
        return assetSpecData;
    }

    public void setAssetSpecData(List<GUiAssetSpecData> assetSpecData) {
        this.assetSpecData = assetSpecData;
    }

}
