/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class UpdateWorkOrderOperationStepsRequestDTO {
    private String workOrder;
    private String operationStatus;
    private String whoModifiedStep;
    private long stepOrder;
    private long stepOrderSub;
    private String businessUnit;
    private long routeRev;
    private Long mfgQty;
    private String partNumber;
    private String partRevision;
    private Long dateCodeQuantity;
    

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getWhoModifiedStep() {
        return whoModifiedStep;
    }

    public void setWhoModifiedStep(String whoModifiedStep) {
        this.whoModifiedStep = whoModifiedStep;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(long routeRev) {
        this.routeRev = routeRev;
    }

    public Long getMfgQty() {
        return mfgQty;
    }

    public void setMfgQty(Long mfgQty) {
        this.mfgQty = mfgQty;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public Long getDateCodeQuantity() {
        return dateCodeQuantity;
    }

    public void setDateCodeQuantity(Long dateCodeQuantity) {
        this.dateCodeQuantity = dateCodeQuantity;
    }
    
    
}
