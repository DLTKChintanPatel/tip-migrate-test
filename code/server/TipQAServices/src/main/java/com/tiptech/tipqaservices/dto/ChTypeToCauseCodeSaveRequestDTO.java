// LINT_TAG A58E1C141805585367B8F2BA42FB5A8CB937622F39F089A1AE27E4D3F6BCCE7B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToCause;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ChTypeToCauseCodeSaveRequestDTO extends BaseRequestDTO {
    private List<ChTypeToCause> chTypeToCauseList;

    public List<ChTypeToCause> getChTypeToCauseList() {
        return chTypeToCauseList;
    }

    public void setChTypeToCauseList(List<ChTypeToCause> chTypeToCauseList) {
        this.chTypeToCauseList = chTypeToCauseList;
    }
}
