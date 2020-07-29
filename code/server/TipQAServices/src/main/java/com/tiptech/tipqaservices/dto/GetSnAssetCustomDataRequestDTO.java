// LINT_TAG B1497051F3B692F38EB1DE52D70DE4A12AB1D9F01483F5C16444F809610E2A58
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetSnAssetCustomDataRequestDTO extends BaseRequestDTO {
    private long snCustomDataPk;

    public long getSnCustomDataPk() {
        return snCustomDataPk;
    }

    public void setSnCustomDataPk(long snCustomDataPk) {
        this.snCustomDataPk = snCustomDataPk;
    }

}
