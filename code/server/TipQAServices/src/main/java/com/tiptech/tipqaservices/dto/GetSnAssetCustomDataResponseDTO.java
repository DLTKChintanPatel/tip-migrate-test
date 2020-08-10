// LINT_TAG AA9616913F84030CFC8BDA31FD93EFEB5189AEF53D5FD2FFE3F959A2E6080253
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
