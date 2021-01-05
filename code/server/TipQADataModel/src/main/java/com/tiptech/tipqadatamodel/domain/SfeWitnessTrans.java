// LINT_TAG 1E96271C0B4D9F9430AD20820A3F24EC389C4BD6EAD092AD6870C7BC51790177
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author aef
 */
public class SfeWitnessTrans extends DomainBase{
    private String workOrder;
    private String businessUnit;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String serialNum;
    private BigDecimal quantity;
    private String whoWitnessed;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateWitnessed;
    private Long witnessCommentMtsn;
    private String RStatus;
    private Long attachmentGrp;
    private String firstName;
    private String lastName;

    public SfeWitnessTrans() {
        super();
    }

    public SfeWitnessTrans(String workOrder, String businessUnit, String operationCode, Long stepOrder, Long stepOrderSub, String serialNum, BigDecimal quantity, String whoWitnessed, Date dateWitnessed, Long witnessCommentMtsn, String rStatus, Long attachmentGrp) {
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

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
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
    }

    public Date getDateWitnessed() {
        return dateWitnessed;
    }

    public void setDateWitnessed(Date dateWitnessed) {
        this.dateWitnessed = dateWitnessed;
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
