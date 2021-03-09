// LINT_TAG 8BFABEFA3DAC014B1128E7A10DFA9CE37751415C7855718A4A4E06381B20FA16
package com.tiptech.tipqadatamodel.dto;

public class FmeTypeTaskPlanTempRelUpdateSaveRequestDTO extends BaseRequestDTO {
    private FmeTypeTaskPlanTempRelDTO fmeTypeTaskPlanTempRelRecord;

    public FmeTypeTaskPlanTempRelDTO getFmeTypeTaskPlanTempRelRecord() {
        return fmeTypeTaskPlanTempRelRecord;
    }

    public void setFmeTypeTaskPlanTempRelRecord(FmeTypeTaskPlanTempRelDTO fmeTypeTaskPlanTempRelRecord) {
        this.fmeTypeTaskPlanTempRelRecord = fmeTypeTaskPlanTempRelRecord;
    }
}
