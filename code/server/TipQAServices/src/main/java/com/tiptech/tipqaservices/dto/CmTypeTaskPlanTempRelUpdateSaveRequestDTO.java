// LINT_TAG 3D6D20310DF09DCEE22843B27753F39DD861F1D452B1E833C603DFA92A869F55
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeTaskPlanTempRelDTO;

public class CmTypeTaskPlanTempRelUpdateSaveRequestDTO extends BaseRequestDTO {
    private CmTypeTaskPlanTempRelDTO cmTypeTaskPlanTempRelRecord;

    public CmTypeTaskPlanTempRelDTO getCmTypeTaskPlanTempRelRecord() {
        return cmTypeTaskPlanTempRelRecord;
    }

    public void setCmTypeTaskPlanTempRelRecord(CmTypeTaskPlanTempRelDTO cmTypeTaskPlanTempRelRecord) {
        this.cmTypeTaskPlanTempRelRecord = cmTypeTaskPlanTempRelRecord;
    }
}
