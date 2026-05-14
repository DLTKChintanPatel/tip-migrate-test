package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.io.Serializable;
import java.util.Date;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class SfeWitnessTransId implements Serializable {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_WITNESSED", nullable = false, length = 7)
    private Date dateWitnessed;
    @Column(name = "OPERATION_CODE", nullable = false, length = 15)
    private String operationCode;
    @Column(name = "SERIALNUM", length = 40)
    private String serialNum;
    @Column(name = "STEP_ORDER")
    private Long stepOrder;
    @Column(name = "STEP_ORDER_SUB")
    private Long stepOrderSub;
    @Column(name = "WHO_WITNESSED", nullable = false, length = 8)
    private String whoWitnessed;
    @Column(name = "WORK_ORDER", nullable = false, length = 50)
    private String workOrder;

    public SfeWitnessTransId() {
    }

    public SfeWitnessTransId(String businessUnit, Date dateWitnessed, String operationCode, String serialNum, Long stepOrder, Long stepOrderSub, String whoWitnessed, String workOrder) {
        this.businessUnit = businessUnit;
        this.dateWitnessed = dateWitnessed;
        this.operationCode = operationCode;
        this.serialNum = serialNum;
        this.stepOrder = stepOrder;
        this.stepOrderSub = stepOrderSub;
        this.whoWitnessed = whoWitnessed;
        this.workOrder = workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateWitnessed() {
        return dateWitnessed;
    }

    public void setDateWitnessed(Date dateWitnessed) {
        this.dateWitnessed = dateWitnessed;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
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

    public String getWhoWitnessed() {
        return whoWitnessed;
    }

    public void setWhoWitnessed(String whoWitnessed) {
        this.whoWitnessed = whoWitnessed;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SfeWitnessTransId that)) return false;
        return Objects.equals(getBusinessUnit(), that.getBusinessUnit()) && Objects.equals(getDateWitnessed(), that.getDateWitnessed()) && Objects.equals(getOperationCode(), that.getOperationCode()) && Objects.equals(getSerialNum(), that.getSerialNum()) && Objects.equals(getStepOrder(), that.getStepOrder()) && Objects.equals(getStepOrderSub(), that.getStepOrderSub()) && Objects.equals(getWhoWitnessed(), that.getWhoWitnessed()) && Objects.equals(getWorkOrder(), that.getWorkOrder());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getDateWitnessed(), getOperationCode(), getSerialNum(), getStepOrder(), getStepOrderSub(), getWhoWitnessed(), getWorkOrder());
    }
}