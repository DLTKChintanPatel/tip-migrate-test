// LINT_TAG EFC41362356A878313DFE42EFD13FCD88E7258D4B2D3883671F1CFFA00DD481B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToCauseDTO;

import java.util.List;

public class ChTypeToCauseCodeListResponseDTO extends BaseDTO {
    private List<ChTypeToCauseDTO> chTypeToCauseList;

    public List<ChTypeToCauseDTO> getChTypeToCauseList() {
        return chTypeToCauseList;
    }

    public void setChTypeToCauseList(List<ChTypeToCauseDTO> chTypeToCauseList) {
        this.chTypeToCauseList = chTypeToCauseList;
    }
}
