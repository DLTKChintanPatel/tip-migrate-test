// LINT_TAG 6FC004BE84BF1E45B97C618E6D2C97A1C44CA5567ADD889FC9F5770FE78D7518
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
