// LINT_TAG 695FDC1FC68A961EF0D5ED6085CD0AB1B20D0249CC1499E3735D70DFA6C1AECA

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GPlanApprListRequestDTO extends BaseRequestDTO{
    private String planItem;
    private long planNumber;
    private long planRevision;

    public String getPlanItem() {
        return planItem;
    }

    public void setPlanItem(String planItem) {
        this.planItem = planItem;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }
}
