// LINT_TAG C4CD99FE4ED950495F5225ABBC496DAB6D683D68857F0364EB06C6C70BCD4

package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class FindFormGWorkOrderOperationStepsDTO {
    private long stepOrder;
    private long stepOrderSub;
    private String operationCode;
    private String operationDesc;
    private String businessUnit;
    private String workOrder;
    private BigDecimal stepQty;

    //additional fields
    private long auditTrailRevision; // TFS-2506375: Renamed from routeRev
    private String operationStatus;
    private Long GOperationHistPk;

    public FindFormGWorkOrderOperationStepsDTO() {
    }
    
    public FindFormGWorkOrderOperationStepsDTO(Object[] element){
        int i = 0;
        this.stepOrder = element[i] == null ? null : ((Number) element[i++]).longValue();
        this.stepOrderSub = element[i] == null ? null : ((Number) element[i++]).longValue();
        this.operationCode = (String) element[i++];
        this.operationDesc = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.auditTrailRevision = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.workOrder = (String) element[i++];
        this.operationStatus = (String) element[i++];
        this.GOperationHistPk = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.stepQty = (BigDecimal) element[i]; i++;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
    }

    public BigDecimal getStepQty() {
        return stepQty;
    }

    public void setStepQty(BigDecimal stepQty) {
        this.stepQty = stepQty;
    }
}
