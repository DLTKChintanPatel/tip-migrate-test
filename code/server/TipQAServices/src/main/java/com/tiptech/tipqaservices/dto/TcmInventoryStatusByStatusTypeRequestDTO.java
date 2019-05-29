// LINT_TAG 1DB098C09890EB1E27762E14B9AFA4F49D45A9101767D7D5CC1F569E254E355D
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
