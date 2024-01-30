// LINT_TAG E16A9FBD4FE45AE459AB4DC8A847ABEB32793DF0F2041DEEB0B1FD4C28CAB5C5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GtCriteriaReqToolListResponseDTO extends BaseDTO {
    private List<GtCritRequiredTools> gtCritRequiredTools;

    public List<GtCritRequiredTools> getGtCritRequiredTools() {
        return gtCritRequiredTools;
    }

    public void setGtCritRequiredTools(List<GtCritRequiredTools> gtCritRequiredTools) {
        this.gtCritRequiredTools = gtCritRequiredTools;
    }
    
}
