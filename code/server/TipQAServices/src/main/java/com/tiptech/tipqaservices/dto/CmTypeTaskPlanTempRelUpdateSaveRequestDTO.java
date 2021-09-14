// LINT_TAG F4E4224AB27E1E4605639ED972E0FF59804E2A899BA87468241DDD8ED41CA539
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
