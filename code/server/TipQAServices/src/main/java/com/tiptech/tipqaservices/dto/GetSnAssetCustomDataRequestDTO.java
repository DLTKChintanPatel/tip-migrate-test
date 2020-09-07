// LINT_TAG D69DBD86ED66CDF0836E89946526A776853786416E3DFFF188FA6AC1E98DEB90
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
