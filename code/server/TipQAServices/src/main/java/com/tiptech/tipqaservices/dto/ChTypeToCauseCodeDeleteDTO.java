// LINT_TAG F696250B7071F33C5F7DDEA71E8C7E761FD19E44D50DE5B47D256DA27D3F15C7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToCause;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToCauseCodeDeleteDTO extends BaseRequestDTO {
    ChTypeToCause chTypeToCause;

    public ChTypeToCause getChTypeToCause() {
        return chTypeToCause;
    }

    public void setChTypeToCause(ChTypeToCause chTypeToCause) {
        this.chTypeToCause = chTypeToCause;
    }
}
