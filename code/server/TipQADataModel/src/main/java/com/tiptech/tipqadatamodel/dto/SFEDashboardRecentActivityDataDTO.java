// LINT_TAG 61CCF6E75A450FA60F939DEBE5AFD2B229CE93E8F2CC68CEBAA814B6A66E7512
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
    private String workOrder;
    private BigDecimal duration;
    private BigDecimal standard;
    private BigDecimal timeSpentPercentage;

    public SFEDashboardRecentActivityDataDTO() {
    }

    public SFEDashboardRecentActivityDataDTO(Object[] element) {
        this.operator = (String) element[0];
        this.operatorCode = (String) element[1];
        this.clockOn = (Date) element[2];
        this.workOrder = (String) element[3];
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            this.duration = (element[4] != null) ? BigDecimal.valueOf(((Number) element[4]).longValue()) : BigDecimal.ZERO;
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            this.duration = (element[4] != null) ? (BigDecimal) element[4] : BigDecimal.ZERO;
        }
        this.standard = ( element[5] != null ) ? (BigDecimal) element[5] : BigDecimal.ZERO;
        this.timeSpentPercentage =( element[6] != null ) ? (BigDecimal) element[6] : BigDecimal.ZERO;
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
}