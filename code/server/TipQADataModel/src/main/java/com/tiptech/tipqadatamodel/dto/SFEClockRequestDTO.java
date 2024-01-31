// LINT_TAG 83007919FD09D2CF6EE6F01900A9C0A459676D42D43CB1309C9A202AE7275950
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class SFEClockRequestDTO extends BaseRequestDTO {
    
    private String workOrder;
    private String loginId;
    private String businessUnit;
    private String transactType;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;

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

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }
}
