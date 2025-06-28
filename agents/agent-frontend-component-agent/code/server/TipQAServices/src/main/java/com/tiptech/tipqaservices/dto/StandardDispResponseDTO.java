package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.StandardDispDTO;
import java.util.List;

public class StandardDispResponseDTO extends BaseDTO {
    private List<StandardDispDTO> standardDisp;

    public List<StandardDispDTO> getStandardDisp() {
        return standardDisp;
    }

    public void setStandardDisp(List<StandardDispDTO> standardDisp) {
        this.standardDisp = standardDisp;
    }
    
}
