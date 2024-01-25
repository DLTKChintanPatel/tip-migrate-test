// LINT_TAG BC7CA43F5D731E7E394397AF7A411588FBEA15D6E3C67816E1E78ED26C80CE84
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class ValidateAllRecordAssetElementDataRequestDTO extends BaseRequestDTO {
    private List<RecordAssetNumberValidationRequestDTO> recordAssets;

    public List<RecordAssetNumberValidationRequestDTO> getRecordAssets() {
        return recordAssets;
    }

    public void setRecordAssets(List<RecordAssetNumberValidationRequestDTO> recordAssets) {
        this.recordAssets = recordAssets;
    }
}
