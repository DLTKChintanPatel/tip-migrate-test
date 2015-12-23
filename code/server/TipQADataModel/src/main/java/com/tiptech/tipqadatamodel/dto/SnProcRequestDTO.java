/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author rjw
 */
public class SnProcRequestDTO extends BaseDTO {
    private String loginId;
    private String businessUnit;
    private String operationCode;
    private String transactionType;
    private long StepOrder;
    private long StepOrderSub;
    private String workOrder;
    private String lotCode;
    private String heatCode;
    private String dateCode;
    private String traceCode;
    private long OpCodeRevision;
    private long ncsn;
    private String ncLetter;
    private long ncQtyNc;
    private String defectCode;
    private long defectQty;
    private String defectNum;
    private String whoModified;
    private String workCenter;
    private String componentPart;
    private String serialnum;
    private String partNumber;    
            
    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public long getStepOrder() {
        return StepOrder;
    }

    public void setStepOrder(long StepOrder) {
        this.StepOrder = StepOrder;
    }

    public void setStepOrder(BigDecimal StepOrder) {
        this.StepOrder = StepOrder.longValue();
    }

    public long getStepOrderSub() {
        return StepOrderSub;
    }

    public void setStepOrderSub(long StepOrderSub) {
        this.StepOrderSub = StepOrderSub;
    }

    public void setStepOrderSub(BigDecimal StepOrderSub) {
        this.StepOrderSub = StepOrderSub.longValue();
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public long getOpCodeRevision() {
        return OpCodeRevision;
    }

    public void setOpCodeRevision(long OpCodeRevision) {
        this.OpCodeRevision = OpCodeRevision;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(long ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public long getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(long defectQty) {
        this.defectQty = defectQty;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getComponentPart() {
        return componentPart;
    }

    public void setComponentPart(String componentPart) {
        this.componentPart = componentPart;
    }

    public String getSerialnum() {
        return serialnum;
    }

    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getDefectNum() {
        return defectNum;
    }

    public void setDefectNum(String defectNum) {
        this.defectNum = defectNum;
    }

    
}
