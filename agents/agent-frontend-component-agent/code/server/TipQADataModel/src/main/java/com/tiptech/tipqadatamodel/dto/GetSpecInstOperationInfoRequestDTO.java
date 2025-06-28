// LINT_TAG A02749C0DB28FC5822DCC03C6D69DB89407657F286FCD5F1B0EA25D9240EE656
package com.tiptech.tipqadatamodel.dto;

public class GetSpecInstOperationInfoRequestDTO extends BaseRequestDTO {
    private String operationCode;
    private Long planNumber;
    private Long planRevision;

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
    }

}
