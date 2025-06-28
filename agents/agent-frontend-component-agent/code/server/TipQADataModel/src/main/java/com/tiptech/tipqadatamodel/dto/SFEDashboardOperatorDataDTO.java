// LINT_TAG D6DD3302BC8909D3CA80395ADC407833DBA524901250F95B8F96DA0B8B171E1A
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

public class SFEDashboardOperatorDataDTO extends BaseDTO implements Serializable {
    private String operator;
    private String operatorName;
    private String operatorCode;
    private String workOrder;
    private String partNumber;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date clockOn;
    private Long stepOrder;
    private Long stepOrderSub;
    private BigDecimal duration;
    private BigDecimal standard;
    private BigDecimal timeSpentPercentage;
    private BigDecimal operationHours;
    private Date clockOff;

    public SFEDashboardOperatorDataDTO() {
    }
    public SFEDashboardOperatorDataDTO(Object[] element) {
        this.operator = (String) element[0];
        this.operatorName = (String) element[1];
        this.operatorCode = (String) element[2];
        this.workOrder = (String) element[3];
        this.partNumber = (String) element[4];
        this.clockOn = (Date) element[5];
        this.stepOrder = (element[6] != null) ? ((BigDecimal) element[6]).longValue() : 0;
        this.stepOrderSub = (element[7] != null) ? ((BigDecimal) element[7]).longValue() : 0;
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            this.duration = (element[8] != null) ? BigDecimal.valueOf(((Number) element[8]).longValue()) : BigDecimal.ZERO;
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            this.duration = (element[8] != null) ? (BigDecimal) element[8] : BigDecimal.ZERO;
        }
        this.standard = ( element[9] != null ) ? (BigDecimal) element[9] : BigDecimal.ZERO;
        this.timeSpentPercentage =( element[10] != null ) ? (BigDecimal) element[10] : BigDecimal.ZERO;
        this.clockOff = element[11] != null ? (Date) element[11] : null;
        this.operationHours = element[12] != null ? (BigDecimal) element[12] : null;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getOperatorName() {
        return operatorName;
    }

    public void setOperatorName(String operatorName) {
        this.operatorName = operatorName;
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

    public Date getClockOn() {
        return clockOn;
    }

    public void setClockOn(Date clockOn) {
        this.clockOn = clockOn;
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

    public BigDecimal getDuration() {
        return duration;
    }

    public void setDuration(BigDecimal duration) {
        this.duration = duration;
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

    public BigDecimal getOperationHours() {
        return operationHours;
    }

    public void setOperationHours(BigDecimal operationHours) {
        this.operationHours = operationHours;
    }

    public Date getClockOff() {
        return clockOff;
    }

    public void setClockOff(Date clockOff) {
        this.clockOff = clockOff;
    }
}
