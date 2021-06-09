// LINT_TAG FEB4ECB65767E0B263D67478A56DFC7B401A7965C83A8D1B91EB192782A3964B
package com.tiptech.tipqadatamodel.dto;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.io.IOException;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;
import java.sql.SQLException;

public class SFEDashboardRecentActivityDataDTO  extends BaseDTO implements Serializable {
    private String operator;
    private String operatorCode;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date clockOn;
    private String workOrder;
    private Integer duration;
    private BigDecimal standard;
    private BigDecimal timeSpentPercentage;

    public SFEDashboardRecentActivityDataDTO() {
    }

    public SFEDashboardRecentActivityDataDTO(Object[] element) {
        this.operator = (String) element[0];
        this.operatorCode = (String) element[1];
        this.clockOn = (Date) element[2];
        this.workOrder = (String) element[3];
        this.duration = (element[4] != null) ? ((Integer) element[4]).intValue() : 0;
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

    public Integer getDuration() {
        return duration;
    }

    public void setDuration(Integer duration) {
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