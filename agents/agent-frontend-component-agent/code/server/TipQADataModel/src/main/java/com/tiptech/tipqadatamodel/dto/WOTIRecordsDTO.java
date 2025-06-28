// LINT_TAG 91DFD2E3211903345193D485A938426E38B707FAF070F991EE9715066EBF5E9A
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
import java.util.Arrays;
import java.util.Date;

/**
 *
 * @author avmin
 */
public class WOTIRecordsDTO {
    private String serialnum;
    private Long snsn;
    private Long dateCodeQuantity;
    private Long defectQty;
    private String defectnum;
    private Boolean retestInsp;
    private String operation;
    private Long stepOrder;
    private Long stepOrderSub;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date opdatetime;
    private String operator;
    private String operationMethod;
    private String workOrder;
    
    public void updateObject(Object[] queryResponse) {
        
        if (queryResponse == null || queryResponse.length < 12) {
            StringBuffer message = new StringBuffer(500)
                        .append("Expecting a non-null query response array with a length of 12.")
                        .append("\nReceived the value :")
                        .append("\n")
                        .append(Arrays.toString(queryResponse));
                        
            throw new IllegalArgumentException(message.toString());
        }
        
        this.serialnum = (String)queryResponse[0];
        this.snsn = queryResponse[1] != null ? ((BigDecimal)queryResponse[1]).longValueExact() : null;
        this.dateCodeQuantity = queryResponse[2] != null ? ((BigDecimal)queryResponse[2]).longValueExact() : null;
        this.defectQty = queryResponse[3] != null ? ((BigDecimal)queryResponse[3]).longValueExact() : null;
        this.defectnum = (String) queryResponse[4];
        this.retestInsp = "T".equals((String)queryResponse[5]);
        this.operation = (String)queryResponse[6];
        this.stepOrder = queryResponse[7] != null ? ((BigDecimal)queryResponse[7]).longValueExact() : null;
        this.stepOrderSub = queryResponse[8] != null ? ((BigDecimal)queryResponse[8]).longValueExact() : null;
        this.opdatetime = (Date)queryResponse[9];
        this.operator = (String)queryResponse[10];
        this.operationMethod = (String)queryResponse[11];
        this.workOrder = (String)queryResponse[12];
    }
    
    public String getSerialnum() {
        return serialnum;
    }

    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public Long getDateCodeQuantity() {
        return dateCodeQuantity;
    }

    public void setDateCodeQuantity(Long dateCodeQuantity) {
        this.dateCodeQuantity = dateCodeQuantity;
    }

    public Long getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(Long defectQty) {
        this.defectQty = defectQty;
    }

    public Boolean getRetestInsp() {
        return retestInsp;
    }

    public void setRetestInsp(Boolean retestInsp) {
        this.retestInsp = retestInsp;
    }
    
    public String getDefectnum() {
        return defectnum;
    }

    public void setDefectnum(String defectnum) {
        this.defectnum = defectnum;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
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

    public Date getOpdatetime() {
        return opdatetime;
    }

    public void setOpdatetime(Date opdatetime) {
        this.opdatetime = opdatetime;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getOperationMethod() {
        return operationMethod;
    }

    public void setOperationMethod(String operationMethod) {
        this.operationMethod = operationMethod;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }    
}
