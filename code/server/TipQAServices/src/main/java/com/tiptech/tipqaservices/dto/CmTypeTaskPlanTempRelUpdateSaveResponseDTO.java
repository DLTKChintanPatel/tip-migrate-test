// LINT_TAG 92B7109F4DFB100048142B0387F73C6F72A654DE759E34003EDF3C877B6D3CD8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeTaskPlanTempRelDTO;

public class CmTypeTaskPlanTempRelUpdateSaveResponseDTO extends BaseDTO {
    private CmTypeTaskPlanTempRelDTO cmTypeTaskPlanTempRelRecord;

    public CmTypeTaskPlanTempRelDTO getCmTypeTaskPlanTempRelRecord() {
        return cmTypeTaskPlanTempRelRecord;
    }

    public void setCmTypeTaskPlanTempRelRecord(CmTypeTaskPlanTempRelDTO cmTypeTaskPlanTempRelRecord) {
        this.cmTypeTaskPlanTempRelRecord = cmTypeTaskPlanTempRelRecord;
    }
}
