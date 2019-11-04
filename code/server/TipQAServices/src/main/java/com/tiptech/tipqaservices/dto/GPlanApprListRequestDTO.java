// LINT_TAG 78D64655250DEC27AA865FC199C17468ECC7C45E4318FDD0B48A6832652FB765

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
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return (planRevision != null ? planRevision : 0L);
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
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
