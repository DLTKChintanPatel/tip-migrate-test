// LINT_TAG FEB4ECB65767E0B263D67478A56DFC7B401A7965C83A8D1B91EB192782A3964B
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class SFEDashboardOperatorDataDTO {
    private Long LoginId;
    private String Supervisor;
    private Long PartNumber;
    private Long WorkOrder;
    private Long CLOCK_IN_OUT_TIME;
    private Long Operator;
    private Long Operator_Code;
    private Long Operation_Status;
    private Long Duration;
    private Long Standard;

    public Long getLoginId() {
        return LoginId;
    }

    public void setLoginId(Long loginId) {
        LoginId = loginId;
    }

    public String getSupervisor() {
        return Supervisor;
    }

    public void setSupervisor(String supervisor) {
        Supervisor = supervisor;
    }

    public Long getPartNumber() {
        return PartNumber;
    }

    public void setPartNumber(Long partNumber) {
        PartNumber = partNumber;
    }

    public Long getWorkOrder() {
        return WorkOrder;
    }

    public void setWorkOrder(Long workOrder) {
        WorkOrder = workOrder;
    }

    public Long getCLOCK_IN_OUT_TIME() {
        return CLOCK_IN_OUT_TIME;
    }

    public void setCLOCK_IN_OUT_TIME(Long CLOCK_IN_OUT_TIME) {
        this.CLOCK_IN_OUT_TIME = CLOCK_IN_OUT_TIME;
    }

    public Long getOperator() {
        return Operator;
    }

    public void setOperator(Long operator) {
        Operator = operator;
    }

    public Long getOperator_Code() {
        return Operator_Code;
    }

    public void setOperator_Code(Long operator_Code) {
        Operator_Code = operator_Code;
    }

    public Long getOperation_Status() {
        return Operation_Status;
    }

    public void setOperation_Status(Long operation_Status) {
        Operation_Status = operation_Status;
    }

    public Long getDuration() {
        return Duration;
    }

    public void setDuration(Long duration) {
        Duration = duration;
    }

    public Long getStandard() {
        return Standard;
    }

    public void setStandard(Long standard) {
        Standard = standard;
    }

    public SFEDashboardOperatorDataDTO(){}

    public SFEDashboardOperatorDataDTO ( Object[] element ) {
//
    }


}
