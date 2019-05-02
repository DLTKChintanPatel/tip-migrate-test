// LINT_TAG 211CEF74DE3A600CB97B1A92D1BEFF083D1D301F7384EB4A5247CEB89DB84B51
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
