// LINT_TAG E53AF9027EAF2F03CAE5CB8707790A8CFBC3C5410E4E0D94A50EDC3432C4F670
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.util.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "EXTERNAL_CLOCK_DATA")
public class ExternalClockData extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "EXTERNAL_CLOCK_DATA_PK")
    private long externalClockDataPk;
    @Column(name = "LOGINID", nullable = false, length = 8)
    private String loginid;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "TRANSACT_TYPE", nullable = false, length = 1)
    private String transactType;
    @Column(name = "TIME_CHARGE_TYPE", nullable = false, length = 1)
    private String timeChargeType;
    @Column(name = "EVENT_OFFLINE", nullable = false, length = 1)
    private String eventOffline;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "CLOCK_IN_OUT_TIME", nullable = false, length = 7)
    private Date clockInOutTime;
    @Column(name = "BU_TIME_ZONE", nullable = false, length = 35)
    private String buTimeZone;
    @Column(name = "LABOR_TYPE", nullable = false, length = 3)
    private String laborType;
    @Column(name = "ORG_ID", length = 10)
    private String orgId;
    @Column(name = "WORK_ORDER", length = 50)
    private String workOrder;
    @Column(name = "WORK_CENTER", length = 30)
    private String workCenter;
    @Column(name = "STEP_ORDER")
    private Long stepOrder;
    @Column(name = "STEP_ORDER_SUB", nullable = false)
    private Long stepOrderSub;
    @Column(name = "CLOCKED_OUT", nullable = false, length = 1)
    private String clockedOut;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "IS_LOCKED", nullable = false, length = 1)
    private String isLocked;
    @Column(name = "OPERATION_CODE", length = 15)
    private String operationCode;
    @Column(name = "REVISED_BY", length = 8)
    private String revisedBy;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "ERROR_MSG", columnDefinition = "CLOB", nullable = true)
    private Clob errorMsg;

    // Non-DB field
    @Transient
    private String errorMsgStr;

    public ExternalClockData() {
        this.isLocked = "F";
    }

    public long getExternalClockDataPk() {
        return externalClockDataPk;
    }

    public void setExternalClockDataPk(long externalClockDataPk) {
        this.externalClockDataPk = externalClockDataPk;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginId) {
        this.loginid = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTransactType() {
        return transactType;
    }

    public void setTransactType(String transactType) {
        this.transactType = transactType;
    }

    public String getTimeChargeType() {
        return timeChargeType;
    }

    public void setTimeChargeType(String timeChargeType) {
        this.timeChargeType = timeChargeType;
    }

    public String getEventOffline() {
        return eventOffline;
    }

    public void setEventOffline(String eventOffline) {
        this.eventOffline = eventOffline;
    }

    public Date getClockInOutTime() {
        return clockInOutTime;
    }

    public void setClockInOutTime(Date clockInOutTime) {
        this.clockInOutTime = clockInOutTime;
    }

    public String getBuTimeZone() {
        return buTimeZone;
    }

    public void setBuTimeZone(String buTimeZone) {
        this.buTimeZone = buTimeZone;
    }

    public String getLaborType() {
        return laborType;
    }

    public void setLaborType(String laborType) {
        this.laborType = laborType;
    }

    public String getOrgId() {
        return orgId;
    }

    public void setOrgId(String orgId) {
        this.orgId = orgId;
    }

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

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getClockedOut() {
        return clockedOut;
    }

    public void setClockedOut(String clockedOut) {
        this.clockedOut = clockedOut;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public Clob getErrorMsg() {
        return errorMsg;
    }

    public void setErrorMsg(Clob errorMsg) throws Exception {
        this.errorMsg = errorMsg;
        this.errorMsgStr = StringHelper.clobToString(errorMsg);
    }

    public String getErrorMsgStr() {
        return errorMsgStr;
    }

    public void setErrorMsgStr(String errorMsgStr) throws Exception {
        this.errorMsgStr = errorMsgStr;
        this.errorMsg = StringHelper.stringToClob(errorMsgStr);
    }

    public String getIsLocked() {
        return isLocked;
    }

    public void setIsLocked(String isLocked) {
        this.isLocked = isLocked;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }
}