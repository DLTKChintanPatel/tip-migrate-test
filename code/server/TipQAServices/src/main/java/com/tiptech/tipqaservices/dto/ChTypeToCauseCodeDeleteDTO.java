// LINT_TAG 28D6B86636F87F729D671877EA20200988A343C81D73062121E77004343380E3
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
