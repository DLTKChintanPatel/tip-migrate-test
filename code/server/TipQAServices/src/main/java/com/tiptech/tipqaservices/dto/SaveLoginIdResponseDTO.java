// LINT_TAG 6599815C03BE626890B0917524B433A732210313785361993366E949CD8ADDD9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AcIdsDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SaveLoginIdResponseDTO extends BaseDTO{
    private AcIdsDTO acIds;

    public void setAcIds(AcIdsDTO acIds) {
        this.acIds = acIds;
    }

    public AcIdsDTO getAcIds() {
        return acIds;
    }
}
