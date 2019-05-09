// LINT_TAG 7DDCD7DCF2F5D1A2D0968358842FB575F0B936FA50DC450B408229ABE070E540

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GPlanApprListRequestDTO extends BaseRequestDTO{
    private String planItem;
    private Long planNumber;
    private Long planRevision;
    private String itemValue;
    private Long specInstSn;
    private boolean authorizedOnly;

    public String getPlanItem() {
        return planItem;
    }

    public void setPlanItem(String planItem) {
        this.planItem = planItem;
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
    }

    public String getItemValue() {
        return itemValue;
    }

    public void setItemValue(String itemValue) {
        this.itemValue = itemValue;
    }

    public Long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(Long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public boolean isAuthorizedOnly() {
        return authorizedOnly;
    }

    public void setAuthorizedOnly(boolean authorizedOnly) {
        this.authorizedOnly = authorizedOnly;
    }
    
}
