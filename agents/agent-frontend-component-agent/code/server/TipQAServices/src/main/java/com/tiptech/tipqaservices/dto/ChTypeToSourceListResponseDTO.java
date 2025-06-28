// LINT_TAG B08D99B0BABE2FF03CD89CCFF4CB0B3945852B653DD51A90B494CEDC6D0DE00
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToSourceDTO;

import java.util.List;

public class ChTypeToSourceListResponseDTO extends BaseDTO {
    List<ChTypeToSourceDTO> chTypeToSourceList;

    public List<ChTypeToSourceDTO> getChTypeToSourceList() {
        return chTypeToSourceList;
    }

    public void setChTypeToSourceList(List<ChTypeToSourceDTO> chTypeToSourceList) {
        this.chTypeToSourceList = chTypeToSourceList;
    }
}
