// LINT_TAG 5B820C645B4D90E8DF53F5F8BE75B648760E7A3148D017CE9EF93A746F611EA1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqaservices.service.UserInfo;

public class WorkOrderUpdateNotificationDTO {

    private String workOrder;
    private String loginId;
    private String firstName;
    private String lastName;
    private String operationStep;
    private boolean forWOInst;
    private long routingRev;
    private String businessUnit;

    public String getWorkOrder() {
        return workOrder;
    }

    public long getRoutingRev() {
        return routingRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public String getOperationStep() {
        return operationStep;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setRoutingRev(long routingRev) {
        this.routingRev = routingRev;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public void setOperationStep(String operationStep) {
        this.operationStep = operationStep;
    }

    public void setForWOInst(boolean forWOInst) {
        this.forWOInst = forWOInst;
    }

    public boolean isForWOInst() {
        return forWOInst;
    }

    public void setWorkOrderInfo(GWorkOrders workOrder) {
        setWorkOrder(workOrder.getWorkOrder());
        setRoutingRev(workOrder.getRouteRev());
        setBusinessUnit(workOrder.getBusinessUnit());
    }

    public void setAuthorInfo(UserInfo userInfo) {
        setLoginId(userInfo.getLoginId());
        setFirstName(userInfo.getFirstName());
        setLastName(userInfo.getLastName());
    }
}
