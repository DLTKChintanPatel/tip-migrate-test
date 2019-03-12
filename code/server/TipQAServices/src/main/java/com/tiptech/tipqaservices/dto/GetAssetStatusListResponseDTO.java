// LINT_TAG F70CD7E6BBE5EB4FA9DBE720EE879FBD836B18CA34320DEDA5832874F785A46B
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
