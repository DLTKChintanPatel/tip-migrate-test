// LINT_TAG C3AD230BFA84E7BE52C560CA4B707055B5A182C370ABD3E94D664C57E6F429DA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ChTypeToProgramSaveUpdateRequestDTO extends BaseRequestDTO {
    private List<ChTypeToProgramCode> chTypeToProgramList;

    public List<ChTypeToProgramCode> getChTypeToProgramList() {
        return chTypeToProgramList;
    }

    public void setChTypeToProgramList(List<ChTypeToProgramCode> chTypeToProgramList) {
        this.chTypeToProgramList = chTypeToProgramList;
    }
}
