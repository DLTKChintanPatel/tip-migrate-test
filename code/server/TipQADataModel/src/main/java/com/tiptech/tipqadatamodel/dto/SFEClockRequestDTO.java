// LINT_TAG D43B36AFA967249F6ECF614B2B7D3E6323D2681D6FBD56B15DA450E460BAA18C
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class SFEClockRequestDTO {
    
    private String workOrder;
    private String loginId;
    private String businessUnit;
    private String transactType;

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

    public String getTransactType() {
        return transactType;
    }

    public void setTransactType(String transactType) {
        this.transactType = transactType;
    }

    
}
