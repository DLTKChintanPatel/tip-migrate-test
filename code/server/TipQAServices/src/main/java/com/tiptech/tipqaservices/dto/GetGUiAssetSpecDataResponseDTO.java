// LINT_TAG B1EAF5AD730CBBDCC6DC6D3552D975879E43DC753E6F6F27452772F69EFDCCD2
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
