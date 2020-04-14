// LINT_TAG 637C33A1DD22415CBBF976B9781FC7DF222EB7809F36607FA58D093AA2B49FA5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CancelChangeEventRequestDTO extends BaseDTO{

    public CancelChangeEventRequestDTO() {
    }

    public String planItem;
    public String itemValue;
    public long specInstSn;
    public Long planNumber;
    public String businessUnit;
    public Long planRevision;
    public String gPlanningApprovalType;

    public String getPlanItem() {
        return planItem;
    }

    public void setPlanItem(String planItem) {
        this.planItem = planItem;
    }

    public String getItemValue() {
        return itemValue;
    }

    public void setItemValue(String itemValue) {
        this.itemValue = itemValue;
    }

    public long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(long specInstSn) {
        this.specInstSn = specInstSn;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getgPlanningApprovalType() {
        return gPlanningApprovalType;
    }

    public void setgPlanningApprovalType(String gPlanningApprovalType) {
        this.gPlanningApprovalType = gPlanningApprovalType;
    }
}
