// LINT_TAG 9EEC991A6CD4228CEFDD1E62235B580CD3AFC74CA12677CCD138645013B8E27E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class FmeTypeTaskPlanTempRelUpdateSaveResponseDTO extends BaseDTO {
    private FmeTypeTaskPlanTempRelDTO fmeTypeTaskPlanTempRelRecord;

    public FmeTypeTaskPlanTempRelDTO getFmeTypeTaskPlanTempRelRecord() {
        return fmeTypeTaskPlanTempRelRecord;
    }

    public void setFmeTypeTaskPlanTempRelRecord(FmeTypeTaskPlanTempRelDTO fmeTypeTaskPlanTempRelRecord) {
        this.fmeTypeTaskPlanTempRelRecord = fmeTypeTaskPlanTempRelRecord;
    }
}
