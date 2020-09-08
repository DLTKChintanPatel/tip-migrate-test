// LINT_TAG AAE30A67F1EDD5D39638249C2FA7F0D215BD6241581DAE8F4B0DE40C4D3D21A9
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
