// LINT_TAG EDC8E87DAD515B64AC991EB21C67C399EB3BBCC324369EC25D0555121692CA69
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mob
 */
public class WorkOrderOperationRequestDTO extends BaseRequestDTO {
    
    private String workOrder;
    private long auditTrailRevision;
    private String partNumber;
    private long planNumber;
    private long planRevision;
    private boolean checkChangeEventNumber;
    private Long changeEventNumber;

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public boolean isCheckChangeEventNumber() {
        return checkChangeEventNumber;
    }

    public void setCheckChangeEventNumber(boolean checkChangeEventNumber) {
        this.checkChangeEventNumber = checkChangeEventNumber;
    }

    public Long getChangeEventNumber() {
        return changeEventNumber;
    }

    public void setChangeEventNumber(Long changeEventNumber) {
        this.changeEventNumber = changeEventNumber;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getWorkOrder() == null) {
            String message = "Work Order Operation request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nWork Order : " + getWorkOrder();
            throw new IllegalArgumentException(message);            
        }
        result = true;

        return result;
    }
}
