// LINT_TAG E318908C083B7903DD5F203A76CAA98FE37220C8EA7D067E6D1E96C7CAA733AB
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
    private long routeRev;
    private String partNumber;
    private long planNumber;
    private long planRevision;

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

    public long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(long routeRev) {
        this.routeRev = routeRev;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartNumber() {
        return partNumber;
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
