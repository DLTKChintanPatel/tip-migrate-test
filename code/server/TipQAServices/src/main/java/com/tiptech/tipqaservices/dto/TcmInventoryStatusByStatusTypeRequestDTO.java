// LINT_TAG A1E703E1CE1167273BA5C7AE77CFDA806FC893FC56B88B57982C2F5B6E2A59DA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TcmInventoryStatusByStatusTypeRequestDTO extends BaseRequestDTO{
    private String statusType;

    public TcmInventoryStatusByStatusTypeRequestDTO() {
    }

    public String getStatusType() {
        return statusType;
    }

    public void setStatusType(String statusType) {
        this.statusType = statusType;
    }
}
