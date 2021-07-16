// LINT_TAG 2C14ABF453FF10F94826A21D6EA556115A9A6EAE493126B01D0BCB526D2BE1B9
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class SfeMultipleOperationClockOnWarningDTO {
    private String workOrder;
    private Long stepOrder;
    private Long stepOrderSub;
    private String operationCode;
    private String stepOrderDesc;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date clockInOutTime;
    private long clockSn;
    private long sfeClockPk;
    private String businessUnit;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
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

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public Date getClockInOutTime() {
        return clockInOutTime;
    }

    public void setClockInOutTime(Date clockInOutTime) {
        this.clockInOutTime = clockInOutTime;
    }

    public long getClockSn() {
        return clockSn;
    }

    public void setClockSn(long clockSn) {
        this.clockSn = clockSn;
    }

    public long getSfeClockPk() {
        return sfeClockPk;
    }

    public void setSfeClockPk(long sfeClockPk) {
        this.sfeClockPk = sfeClockPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
