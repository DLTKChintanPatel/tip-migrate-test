// LINT_TAG F0B2EA075379BD6ED6DA0E18437B9CA311823703EEBDF62D96033B9CBDAEF67D

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;

import java.util.List;

public class CmListResponseDTO extends BaseDTO {
    
    private List<CmListResultDTO> cmResultDTOList;

    public List<CmListResultDTO> getCmResultDTOList() {
        return cmResultDTOList;
    }

    public void setCmResultDTOList(List<CmListResultDTO> cmResultDTOList) {
        this.cmResultDTOList = cmResultDTOList;
    }
}
