//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IPStandardRemarkDTO;
import java.util.List;

public class IPStandardRemarkResponseDTO extends BaseDTO{
    
    private List<IPStandardRemarkDTO> standardRemarks;

    public List<IPStandardRemarkDTO> getStandardRemarks() {
        return standardRemarks;
    }

    public void setStandardRemarks(List<IPStandardRemarkDTO> standardRemarks) {
        this.standardRemarks = standardRemarks;
    }
}
