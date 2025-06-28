// LINT_TAG C6BABA638E2EFD4D28A1FC9D540FF09ECCBE886AFF63061FDF06C62A3828EE97
package com.tiptech.tipqadatamodel.dto;

public class DeleteOrReactivatePlannApprTypeRequestDTO extends BaseRequestDTO {
    private long plannApprTypePk;

    public long getPlannApprTypePk() {
        return plannApprTypePk;
    }

    public void setPlannApprTypePk(long plannApprTypePk) {
        this.plannApprTypePk = plannApprTypePk;
    }
}
