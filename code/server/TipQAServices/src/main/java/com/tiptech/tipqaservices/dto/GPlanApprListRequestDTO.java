// LINT_TAG B5025426109A499CC972B4530710229978B99ABA1A6D2C3829BB800B23560B36

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GPlanApprListRequestDTO extends BaseRequestDTO{
    private String planItem;
    private long planNumber;
    private long planRevision;
    private String itemValue;
    private Long specInstSn;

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
    
}
