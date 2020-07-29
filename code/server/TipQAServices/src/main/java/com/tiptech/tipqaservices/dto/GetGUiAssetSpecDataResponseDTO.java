// LINT_TAG 1A737E3371A26BBC792B8B7B3D9D1112736EE3CA05367E79100116926F367C36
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
