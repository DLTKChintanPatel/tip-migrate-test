// LINT_TAG CB13AA4A34E8075103599B3411C516947E315587474FE65BC336700CC1856419
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RiskManagementRequestDTO extends BaseRequestDTO {

    private long rsksn;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }
}
