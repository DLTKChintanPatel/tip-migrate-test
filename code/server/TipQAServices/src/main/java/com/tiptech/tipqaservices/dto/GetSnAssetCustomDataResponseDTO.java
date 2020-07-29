// LINT_TAG C0AF04C8E2CAE4A228B6BF838D2640BB2F756153B23F366DFEC9957C4E8E9279
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnAssetCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class GetSnAssetCustomDataResponseDTO extends BaseDTO {
    private List<SnAssetCustomData> assetCustomData;

    public List<SnAssetCustomData> getAssetCustomData() {
        return assetCustomData;
    }

    public void setAssetCustomData(List<SnAssetCustomData> assetCustomData) {
        this.assetCustomData = assetCustomData;
    }

}
