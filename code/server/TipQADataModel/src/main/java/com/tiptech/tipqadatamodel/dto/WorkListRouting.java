/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import java.math.*;
/**
 *
 * @author Dhaivat
 */
public class WorkListRouting {
    
    private String operationCode;
//    private Long stepOrder;
//    private Long stepOrderSub;
//    private String operationStatus;
//    private String launchExternalType;  //Method
//    private String workCenter;
//    private String revisedBy;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
//    private Date dateRevised;
//    private String opControlInspection;
//    private String opControlManufacturing;
//    private String opControlOsp;

    
    
    
    public void updateObject(Object[] queryResponse) {
    
        this.operationCode = (String)queryResponse[0];
//        this.stepOrder = (BigDecimal)queryResponse[1];
//        this.stepOrderSub = (BigDecimal)11.123;
//        this.operationStatus = (String)queryResponse[3];
//        this.launchExternalType = (String)queryResponse[4];
//        this.workCenter = (String)queryResponse[5];
//        this.revisedBy = (String)queryResponse[6];
//        this.dateRevised = (Date)queryResponse[7];
//        this.opControlInspection = (String)queryResponse[8];
//        this.opControlManufacturing = (String)queryResponse[9];
//        this.opControlOsp = (String)queryResponse[10];
    
    }
    
    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }
//
//    public long getStepOrder() {
//        return stepOrder;
//    }
//
//    public void setStepOrder(long stepOrder) {
//        this.stepOrder = stepOrder;
//    }
//
//    public long getStepOrderSub() {
//        return stepOrderSub;
//    }
//
//    public void setStepOrderSub(long stepOrderSub) {
//        this.stepOrderSub = stepOrderSub;
//    }
//
//    public String getOperationStatus() {
//        return operationStatus;
//    }
//
//    public void setOperationStatus(String operationStatus) {
//        this.operationStatus = operationStatus;
//    }
//
//    public String getLaunchExternalType() {
//        return launchExternalType;
//    }
//
//    public void setLaunchExternalType(String launchExternalType) {
//        this.launchExternalType = launchExternalType;
//    }
//
//    public String getWorkCenter() {
//        return workCenter;
//    }
//
//    public void setWorkCenter(String workCenter) {
//        this.workCenter = workCenter;
//    }
//
//    public String getRevisedBy() {
//        return revisedBy;
//    }
//
//    public void setRevisedBy(String revisedBy) {
//        this.revisedBy = revisedBy;
//    }
//
//    public Date getDateRevised() {
//        return dateRevised;
//    }
//
//    public void setDateRevised(Date dateRevised) {
//        this.dateRevised = dateRevised;
//    }
//
//    public String getOpControlInspection() {
//        return opControlInspection;
//    }
//
//    public void setOpControlInspection(String opControlInspection) {
//        this.opControlInspection = opControlInspection;
//    }
//
//    public String getOpControlManufacturing() {
//        return opControlManufacturing;
//    }
//
//    public void setOpControlManufacturing(String opControlManufacturing) {
//        this.opControlManufacturing = opControlManufacturing;
//    }
//
//    public String getOpControlOsp() {
//        return opControlOsp;
//    }
//
//    public void setOpControlOsp(String opControlOsp) {
//        this.opControlOsp = opControlOsp;
//    }
    
}
