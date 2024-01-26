// LINT_TAG A172809E72E283F857B0DB553DD7D2013A6F81A61432F398687AB1260320371
package com.tiptech.tipqadatamodel.dto;

public class ApqTypeTaskPlanTempRelUpdateSaveRequestDTO extends BaseRequestDTO {
    private ApqTypeTaskPlanTempRelDTO apqTypeTaskPlanTempRelRecord;

    public ApqTypeTaskPlanTempRelDTO getApqTypeTaskPlanTempRelRecord() {
        return apqTypeTaskPlanTempRelRecord;
    }

    public void setApqTypeTaskPlanTempRelRecord(ApqTypeTaskPlanTempRelDTO apqTypeTaskPlanTempRelRecord) {
        this.apqTypeTaskPlanTempRelRecord = apqTypeTaskPlanTempRelRecord;
    }
}
