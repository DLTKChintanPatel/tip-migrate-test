// LINT_TAG 7C6BD54AA24AD96CF2D94D3F2F0EECEDC37CCFC425C64025DE2883AA2ABFA595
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
