// LINT_TAG 6280192FA643FB0238B8AE01327C09F9BF82C918241011600DE2D2A1D5ED3FAD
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
