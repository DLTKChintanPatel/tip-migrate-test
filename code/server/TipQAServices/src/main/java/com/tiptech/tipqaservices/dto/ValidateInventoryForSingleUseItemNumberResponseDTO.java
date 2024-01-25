// LINT_TAG A7EA5247A884537612269C8DA2827E293AB60EA0226D59176FF9E843675D8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DuplicateInventoryForSingleUseItemNumberResultDTO;

import java.util.List;

public class ValidateInventoryForSingleUseItemNumberResponseDTO extends BaseDTO {
    List<DuplicateInventoryForSingleUseItemNumberResultDTO> duplicateInventoryForSingleUseItemNumberList;

    public List<DuplicateInventoryForSingleUseItemNumberResultDTO> getDuplicateInventoryForSingleUseItemNumberList() {
        return duplicateInventoryForSingleUseItemNumberList;
    }

    public void setDuplicateInventoryForSingleUseItemNumberList(List<DuplicateInventoryForSingleUseItemNumberResultDTO> duplicateInventoryForSingleUseItemNumberList) {
        this.duplicateInventoryForSingleUseItemNumberList = duplicateInventoryForSingleUseItemNumberList;
    }
}
