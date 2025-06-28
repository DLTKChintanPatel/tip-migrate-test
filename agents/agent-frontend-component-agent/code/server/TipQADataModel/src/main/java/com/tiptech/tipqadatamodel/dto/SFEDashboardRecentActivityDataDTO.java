// LINT_TAG 36CD491AB0A8F32E6423B2F6B578FC863B9C0BF98052E96EC1D270F824180ABB
package com.tiptech.tipqadatamodel.dto;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

public class SFEDashboardRecentActivityDataDTO  extends BaseDTO implements Serializable {
    private String operator;
    private String operatorCode;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date clockOn;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date clockOff;
    private String workOrder;
    private BigDecimal stepOrder;
    private BigDecimal duration;
    private BigDecimal standard;
    private BigDecimal timeSpentPercentage;
    private BigDecimal operationHours;
    private String businessUnit;

    public SFEDashboardRecentActivityDataDTO() {
    }

    public SFEDashboardRecentActivityDataDTO(Object[] element) {
        this.operator = (String) element[0];
        this.workOrder = (String) element[1];
        this.operatorCode = (String) element[2];
        this.stepOrder = (element[3] != null ) ? (BigDecimal) element[3] : BigDecimal.ZERO;
        this.clockOn = (Date) element[4];
        this.clockOff =(Date) element[5];

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            this.duration = (element[6] != null) ? BigDecimal.valueOf(((Number) element[6]).longValue()) : BigDecimal.ZERO;
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            this.duration = (element[6] != null) ? (BigDecimal) element[6] : BigDecimal.ZERO;
        }

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            this.standard = (element[7] != null) ? BigDecimal.valueOf(((Number) element[7]).longValue()) : BigDecimal.ZERO;
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            this.standard = ( element[7] != null ) ? (BigDecimal) element[7] : BigDecimal.ZERO;
        }
        this.timeSpentPercentage =( element[8] != null ) ? (BigDecimal) element[8] : BigDecimal.ZERO;
        this.operationHours = ( element[9] != null ) ? (BigDecimal) element[9] : BigDecimal.ZERO;
        this.businessUnit = (String) element[10];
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

    public Date getClockOn() {
        return clockOn;
    }

    public void setClockOn(Date clockOn) {
        this.clockOn = clockOn;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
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

    public Date getClockOff() {
        return clockOff;
    }

    public void setClockOff(Date clockOff) {
        this.clockOff = clockOff;
    }

    public BigDecimal getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(BigDecimal stepOrder) {
        this.stepOrder = stepOrder;
    }

    public BigDecimal getOperationHours() {
        return operationHours;
    }

    public void setOperationHours(BigDecimal operationHours) {
        this.operationHours = operationHours;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}