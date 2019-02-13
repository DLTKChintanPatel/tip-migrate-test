// LINT_TAG 695DEE562400AE0D2485744BBF29CDE8796EC496F6A39115A2B78B3E40B3A7EA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToProgramCodeDTO;

import java.util.List;

public class ChTypeToProgramListResponseDTO extends BaseDTO {
    List<ChTypeToProgramCodeDTO> chTypeToProgramList;

    public List<ChTypeToProgramCodeDTO> getChTypeToProgramList() {
        return chTypeToProgramList;
    }

    public void setChTypeToProgramList(List<ChTypeToProgramCodeDTO> chTypeToProgramList) {
        this.chTypeToProgramList = chTypeToProgramList;
    }
}
