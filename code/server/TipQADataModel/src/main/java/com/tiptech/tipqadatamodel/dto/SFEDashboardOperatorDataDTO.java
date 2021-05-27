// LINT_TAG FEB4ECB65767E0B263D67478A56DFC7B401A7965C83A8D1B91EB192782A3964B
package com.tiptech.tipqadatamodel.dto;

import java.io.Serializable;
import java.math.BigDecimal;

public class SFEDashboardOperatorDataDTO extends BaseDTO implements Serializable {
    private String operator;
    private String operatorCode;
    private String workOrder;
    private String partNumber;
    private Long stepOrder;
    private Long stepOrderSub;
    private BigDecimal standard;
    private BigDecimal timeSpentPercentage;

    public SFEDashboardOperatorDataDTO() {
    }

    public SFEDashboardOperatorDataDTO(Object[] element) {
        this.operator = (String) element[0];
        this.operatorCode = (String) element[1];
        this.workOrder = (String) element[2];
        this.partNumber = (String) element[3];
        this.stepOrder = (element[4] != null) ? ((BigDecimal) element[4]).longValue() : 0;
        this.stepOrderSub = (element[5] != null) ? ((BigDecimal) element[5]).longValue() : 0;
        this.standard = ( element[6] != null ) ? (BigDecimal) element[6] : BigDecimal.ZERO;
        this.timeSpentPercentage =( element[7] != null ) ? (BigDecimal) element[7] : BigDecimal.ZERO;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getOperatorCode() {
        return operatorCode;
    }

    public void setOperatorCode(String operatorCode) {
        this.operatorCode = operatorCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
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

    public BigDecimal getStandard() {
        return standard;
    }

    public void setStandard(BigDecimal standard) {
        this.standard = standard;
    }

    public BigDecimal getTimeSpentPercentage() {
        return timeSpentPercentage;
    }

    public void setTimeSpentPercentage(BigDecimal timeSpentPercentage) {
        this.timeSpentPercentage = timeSpentPercentage;
    }
}
