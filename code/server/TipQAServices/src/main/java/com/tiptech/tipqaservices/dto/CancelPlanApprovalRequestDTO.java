// LINT_TAG 1DB5F367C470ED5A6436AC4DDBEBBD8447A73A1EB78C8646CD7DF6EF55EB7F8D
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
    public String revisionForCancelApproval;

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

    public void setRevisionForCancelApproval(String revisionForCancelApproval) { this.revisionForCancelApproval = revisionForCancelApproval; }

    public String getRevisionForCancelApproval() { return  revisionForCancelApproval; }

    public void setgPlanningApprovalType(String gPlanningApprovalType) {
        this.gPlanningApprovalType = gPlanningApprovalType;
    }
}
