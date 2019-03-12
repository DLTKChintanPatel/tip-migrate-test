// LINT_TAG DA85EFED619B3D4A6106AF8F858B8DCB877FD9E2CBB2CC3F06AA9D1C7CC42463
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GetAssetStatusListResponseDTO extends BaseDTO{
    private List<GtStatus> statusList;

    public GetAssetStatusListResponseDTO() {
    }

    public List<GtStatus> getStatusList() {
        return statusList;
    }

    public void setStatusList(List<GtStatus> statusList) {
        this.statusList = statusList;
    }
    
}
