// LINT_TAG 7C2E306FA890A4E090BF8921896BB3EEEDD4C60A9BC78C8F6F77682197D949E1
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
