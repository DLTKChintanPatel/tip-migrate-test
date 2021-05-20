// LINT_TAG F109D95D5294FD4034EA84EE2D8BCE1E06B6EACE31547D153272867798B655DE

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FmeListResultDTO;
import java.util.List;

public class FmeListResponseDTO extends BaseDTO {
    
    private List<FmeListResultDTO> fmeResultDTOList;

    public List<FmeListResultDTO> getFmeResultDTOList() {
        return fmeResultDTOList;
    }

    public void setFmeResultDTOList(List<FmeListResultDTO> fmeResultDTOList) {
        this.fmeResultDTOList = fmeResultDTOList;
    }
}
