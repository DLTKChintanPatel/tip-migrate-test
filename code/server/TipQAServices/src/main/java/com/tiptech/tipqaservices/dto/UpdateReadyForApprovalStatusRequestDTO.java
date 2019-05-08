// LINT_TAG BF822E8381BAB004DD05D291616D8D25362A372A8981E6F7562A02ECA8341E75
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class UpdateReadyForApprovalStatusRequestDTO extends BaseDTO{

    public UpdateReadyForApprovalStatusRequestDTO() {
    }
    
    public long specInstSn;
    public String planItem;
    public Long planNumber;
    public Long planRivision;
    public String businessUnit;
    public String itemValue;
    public String gPlanningApprovalType;
    public long planRevision;

    public long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(long specInstSn) {
        this.specInstSn = specInstSn;
    }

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

    public Long getPlanRivision() {
        return planRivision;
    }

    public void setPlanRivision(Long planRivision) {
        this.planRivision = planRivision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getItemValue() {
        return itemValue;
    }

    public void setItemValue(String itemValue) {
        this.itemValue = itemValue;
    }

    public String getgPlanningApprovalType() {
        return gPlanningApprovalType;
    }

    public void setgPlanningApprovalType(String gPlanningApprovalType) {
        this.gPlanningApprovalType = gPlanningApprovalType;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

   

}
