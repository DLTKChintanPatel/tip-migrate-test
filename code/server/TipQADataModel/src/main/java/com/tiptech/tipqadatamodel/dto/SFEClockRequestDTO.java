package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class SFEClockRequestDTO {
    
    private String workOrder;
    private String loginId;
    private String businessUnit;

    public SFEClockRequestDTO () {
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    
}
