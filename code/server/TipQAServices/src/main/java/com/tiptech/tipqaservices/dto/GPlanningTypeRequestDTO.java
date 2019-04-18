// LINT_TAG 7315E87F57A6D3F092A02DCEF8AD76F7473C48796D3ABE56CB2C1D89C865FFAE

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GPlanningTypeRequestDTO extends BaseRequestDTO{
    private String planningType;
    private String planningDesc;

    public String getPlanningType() {
        return planningType;
    }

    public void setPlanningType(String planningType) {
        this.planningType = planningType;
    }

    public String getPlanningDesc() {
        return planningDesc;
    }

    public void setPlanningDesc(String planningDesc) {
        this.planningDesc = planningDesc;
    }
    
    
}
