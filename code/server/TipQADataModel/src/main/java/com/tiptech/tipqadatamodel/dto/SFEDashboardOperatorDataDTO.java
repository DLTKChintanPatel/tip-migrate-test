// LINT_TAG FEB4ECB65767E0B263D67478A56DFC7B401A7965C83A8D1B91EB192782A3964B
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class SFEDashboardOperatorDataDTO {
    private Long loginId;
    private String supervisor;
    private Long partNumber;
    private Long workOrder;
    private Long clock_In_Out_Time;
    private Long operator;
    private Long operatorCode;
    private Long operationStatus;
    private Long duration;
    private Long standard;

    public Long getLoginId() {
        return loginId;
    }

    public void setLoginId(Long loginId) {
        this.loginId = loginId;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public Long getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(Long partNumber) {
        this.partNumber = partNumber;
    }

    public Long getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(Long workOrder) {
        this.workOrder = workOrder;
    }

    public Long getClock_In_Out_Time() {
        return clock_In_Out_Time;
    }

    public void setClock_In_Out_Time(Long clock_In_Out_Time) {
        this.clock_In_Out_Time = clock_In_Out_Time;
    }

    public Long getOperator() {
        return operator;
    }

    public void setOperator(Long operator) {
        this.operator = operator;
    }

    public Long getOperatorCode() {
        return operatorCode;
    }

    public void setOperatorCode(Long operatorCode) {
        this.operatorCode = operatorCode;
    }

    public Long getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(Long operationStatus) {
        this.operationStatus = operationStatus;
    }

    public Long getDuration() {
        return duration;
    }

    public void setDuration(Long duration) {
        this.duration = duration;
    }

    public Long getStandard() {
        return standard;
    }

    public void setStandard(Long standard) {
        this.standard = standard;
    }
}
