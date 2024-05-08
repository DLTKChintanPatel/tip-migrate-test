package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class InsertCommonCriteriaResponseDTO extends BaseDTO {
    private List<InspectionSaveCritDTO> ipCrit;    

    public List<InspectionSaveCritDTO> getIpCrit() {
        return ipCrit;
    }

    public void setIpCrit(List<InspectionSaveCritDTO> ipCrit) {
        this.ipCrit = ipCrit;
    }
}
