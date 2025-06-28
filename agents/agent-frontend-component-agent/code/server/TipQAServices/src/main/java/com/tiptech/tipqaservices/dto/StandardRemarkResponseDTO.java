//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.StandardRemarkDTO;
import java.util.List;

public class StandardRemarkResponseDTO extends BaseDTO{
    
    private List<StandardRemarkDTO> standardRemarks;

    public List<StandardRemarkDTO> getStandardRemarks() {
        return standardRemarks;
    }

    public void setStandardRemarks(List<StandardRemarkDTO> standardRemarks) {
        this.standardRemarks = standardRemarks;
    }
}
