// LINT_TAG B16408123ED5BF5E092175E2258FA0D4D76932A06BAE5B5DFE829BD3ED4B8F0
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class SFEToolUsageRequestDTO {
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String businessUnit;
    private String partNumber;
    private String workOrder;
    private long opcodeRevision;
    private String userBusinessUnit;

    public SFEToolUsageRequestDTO() {
    }

    public SFEToolUsageRequestDTO(String operationCode, Long stepOrder, Long stepOrderSub, String businessUnit, String partNumber, String workOrder, long opcodeRevision) {
        this.operationCode = operationCode;
        this.stepOrder = stepOrder;
        this.stepOrderSub = stepOrderSub;
        this.businessUnit = businessUnit;
        this.partNumber = partNumber;
        this.workOrder = workOrder;
        this.opcodeRevision = opcodeRevision;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public String getUserBusinessUnit() {
        return userBusinessUnit;
    }

    public void setUserBusinessUnit(String userBusinessUnit) {
        this.userBusinessUnit = userBusinessUnit;
    }

}
