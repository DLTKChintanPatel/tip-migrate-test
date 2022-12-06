// LINT_TAG BC973063BFECED32A285C727D5C7CB505073B231DB99ED59DAB7B4101762A9A0
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class SfeClockRetDTO {
    private long sfeClockPk;
    private long clockSn;
    private String loginid;
    private String transactType;
    private String workOrder;
    private String operationCode;
    private long stepOrder;
    private String workCenter;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date clockInOutTime;
    private String businessUnit;
    private Long stepOrderSub;
    private String laborType;
    private String rejectDocument;
    private String deptNum;
    private String workShift;
    private String clockFromMachine;

    private String timeChargeType;
    private String revisedBy;

    public SfeClockRetDTO() {
    }
    public SfeClockRetDTO(Object[] element) {
        this.clockSn = ((BigDecimal)element[0]).longValue();;
        this.loginid = (String) element[1];
        this.transactType = (String) element[2];
        this.workOrder = (String) element[3];
        this.operationCode = (String) element[4];
        if (element[5] != null) {
            this.stepOrder = ((BigDecimal) element[5]).longValueExact();
        }
        this.workCenter = (String) element[6];
        this.clockInOutTime = (Date) element[7];
        this.businessUnit = (String) element[8];
        if (element[9] != null) {
            this.stepOrderSub = ((BigDecimal) element[9]).longValueExact();
        }
        this.laborType = (String) element[10];
        this.rejectDocument = (String) element[11];
        this.deptNum = (String) element[12];
        this.sfeClockPk = ((BigDecimal) element[13]).longValueExact();
        this.workShift = (String) element[14];
        this.clockFromMachine = (String) element[15];
        this.timeChargeType = "L";
        this.revisedBy = (String) element[16];
    }

    public long getSfeClockPk() {
        return this.sfeClockPk;
    }

    public void setSfeClockPk(long sfeClockPk) {
        this.sfeClockPk = sfeClockPk;
    }

    public long getClockSn() {
        return this.clockSn;
    }

    public void setClockSn(long clockSn) {
        this.clockSn = clockSn;
    }

    public String getLoginid() {
        return this.loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getTransactType() {
        return this.transactType;
    }

    public void setTransactType(String transactType) {
        this.transactType = transactType;
    }

    public String getWorkOrder() {
        return this.workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return this.operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public long getStepOrder() {
        return this.stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getWorkCenter() {
        return this.workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public Date getClockInOutTime() {
        return this.clockInOutTime;
    }

    public void setClockInOutTime(Date clockInOutTime) {
        this.clockInOutTime = clockInOutTime;
    }

    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getStepOrderSub() {
        return this.stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getLaborType() {
        return this.laborType;
    }

    public void setLaborType(String laborType) {
        this.laborType = laborType;
    }

    public String getRejectDocument() {
        return this.rejectDocument;
    }

    public void setRejectDocument(String rejectDocument) {
        this.rejectDocument = rejectDocument;
    }

    public String getDeptNum() {
        return this.deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public String getWorkShift() {
        return workShift;
    }

    public String getClockFromMachine() {
        return clockFromMachine;
    }

    public void setClockFromMachine(String clockFromMachine) {
        this.clockFromMachine = clockFromMachine;
    }

    public String getTimeChargeType() {
        return timeChargeType;
    }

    public void setTimeChargeType(String timeChargeType) {
        this.timeChargeType = timeChargeType;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }
}
