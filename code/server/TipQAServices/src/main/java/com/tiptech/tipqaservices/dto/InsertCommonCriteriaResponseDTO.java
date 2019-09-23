// LINT_TAG 2DF00DB1AED0C17B3C4D8D90E13B7E957E388C3768752A483BD458116BE091CE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCritRequiredTools;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class InsertCommonCriteriaResponseDTO extends BaseDTO {
    private List<InspectionSaveCritDTO> ipCrit;    
    List<IpCritRequiredTools> commonCritRequiredTools;

    public List<InspectionSaveCritDTO> getIpCrit() {
        return ipCrit;
    }

    public void setIpCrit(List<InspectionSaveCritDTO> ipCrit) {
        this.ipCrit = ipCrit;
    }

    public List<IpCritRequiredTools> getCommonCritRequiredTools() {
        return commonCritRequiredTools;
    }

    public void setCommonCritRequiredTools(List<IpCritRequiredTools> commonCritRequiredTools) {
        this.commonCritRequiredTools = commonCritRequiredTools;
    }
}
