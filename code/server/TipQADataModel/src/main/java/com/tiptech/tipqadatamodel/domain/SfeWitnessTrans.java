// LINT_TAG 4A732BA1C917B09774A0CB56B3BAC951F1C83821B99DF72C91CA057FB426D20F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author aef
 */
@Entity
@Table(name = "SFE_WITNESS_TRANS")
public class SfeWitnessTrans extends DomainBase{
    @EmbeddedId
    private SfeWitnessTransId sfeWitnessTransId;
    @Transient
    private String workOrder;
    @Transient
    private String businessUnit;
    @Transient
    private String operationCode;
    @Transient
    private Long stepOrder;
    @Transient
    private Long stepOrderSub;
    @Transient
    private String serialNum;
    @Column(name = "QUANTITY", nullable = false)
    private BigDecimal quantity;
    @Transient
    private String whoWitnessed;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Transient
    private Date dateWitnessed;
    @Column(name = "WITNESS_COMMENT_MTSN", nullable = false)
    private Long witnessCommentMtsn;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "ATTTACHMENT_GRP", nullable = false)
    private Long attachmentGrp;
    @Transient
    private String firstName;
    @Transient
    private String lastName;

    public SfeWitnessTrans() {
        super();
        this.sfeWitnessTransId = new SfeWitnessTransId();
    }

    public SfeWitnessTrans(String workOrder, String businessUnit, String operationCode, Long stepOrder, Long stepOrderSub, String serialNum, BigDecimal quantity, String whoWitnessed, Date dateWitnessed, Long witnessCommentMtsn, String rStatus, Long attachmentGrp) {
        this.sfeWitnessTransId = new SfeWitnessTransId(businessUnit, dateWitnessed, operationCode, serialNum, stepOrder, stepOrderSub, whoWitnessed, workOrder);
        this.workOrder = workOrder;
        this.businessUnit = businessUnit;
        this.operationCode = operationCode;
        this.stepOrder = stepOrder;
        this.stepOrderSub = stepOrderSub;
        this.serialNum = serialNum;
        this.quantity = quantity;
        this.whoWitnessed = whoWitnessed;
        this.dateWitnessed = dateWitnessed;
        this.witnessCommentMtsn = witnessCommentMtsn;
        this.RStatus = rStatus;
        this.attachmentGrp = attachmentGrp;
    }

    public SfeWitnessTransId getSfeWitnessTransId() {
        return sfeWitnessTransId;
    }

    public void setSfeWitnessTransId(SfeWitnessTransId sfeWitnessTransId) {
        this.sfeWitnessTransId = sfeWitnessTransId;
        this.setBusinessUnit(sfeWitnessTransId.getBusinessUnit());
        this.setDateWitnessed(sfeWitnessTransId.getDateWitnessed());
        this.setOperationCode(sfeWitnessTransId.getOperationCode());
        this.setSerialNum(sfeWitnessTransId.getSerialNum());
        this.setStepOrder(sfeWitnessTransId.getStepOrder());
        this.setStepOrderSub(sfeWitnessTransId.getStepOrderSub());
        this.setWhoWitnessed(sfeWitnessTransId.getWhoWitnessed());
        this.setWorkOrder(sfeWitnessTransId.getWorkOrder());
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
        this.sfeWitnessTransId.setWorkOrder(workOrder);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.sfeWitnessTransId.setBusinessUnit(businessUnit);
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
        this.sfeWitnessTransId.setOperationCode(operationCode);
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
        this.sfeWitnessTransId.setStepOrder(stepOrder);
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
        this.sfeWitnessTransId.setStepOrderSub(stepOrderSub);
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
        this.sfeWitnessTransId.setSerialNum(serialNum);
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getWhoWitnessed() {
        return whoWitnessed;
    }

    public void setWhoWitnessed(String whoWitnessed) {
        this.whoWitnessed = whoWitnessed;
        this.sfeWitnessTransId.setWhoWitnessed(whoWitnessed);
    }

    public Date getDateWitnessed() {
        return dateWitnessed;
    }

    public void setDateWitnessed(Date dateWitnessed) {
        this.dateWitnessed = dateWitnessed;
        this.sfeWitnessTransId.setDateWitnessed(dateWitnessed);
    }

    public Long getWitnessCommentMtsn() {
        return witnessCommentMtsn;
    }

    public void setWitnessCommentMtsn(Long witnessCommentMtsn) {
        this.witnessCommentMtsn = witnessCommentMtsn;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String rStatus) {
        this.RStatus = rStatus;
    }
    
    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }
}