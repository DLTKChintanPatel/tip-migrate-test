// LINT_TAG EEF7FD42B9EFA57E792A0F078DEB04A2333EAFF29BBE561DD1303D3E5794D8BC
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
