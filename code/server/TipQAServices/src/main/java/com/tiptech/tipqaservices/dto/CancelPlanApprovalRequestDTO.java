// LINT_TAG 82908C9A3627DB6C259747D039BFEC349BD63A74FB9A1D13E41717FFCCA58FC2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CancelPlanApprovalRequestDTO extends BaseDTO{

    public CancelPlanApprovalRequestDTO() {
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
