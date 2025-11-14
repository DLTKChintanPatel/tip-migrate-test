// LINT_TAG FA9780323264CF506EEA335FFCEBF24AF5F31FBF4B12C203A2E7224FCB9FB98C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepModifiedResponseDTO;
import com.tiptech.tipqaservices.service.UserInfo;

import java.util.List;

public class WorkOrderUpdateNotificationDTO {

    private String workOrder;
    private String loginId;
    private String firstName;
    private String lastName;
    private String operationStep;
    private boolean forWOInst;
    private long routingRev;
    private String businessUnit;
    private boolean forApprStatus;
    private Long changeEventNum;
    private boolean fromChangeEvent;
    private Long workOrderRevision;
    private boolean stepOrderChangeNotification;
    private Long holdStepOrder;
    private Long holdStepOrderSub;
    private List<WorkOrderOperationStepModifiedResponseDTO> updatedSteps;

    public boolean isStepOrderChangeNotification() {
        return stepOrderChangeNotification;
    }

    public void setStepOrderChangeNotification(boolean stepOrderChangeNotification) {
        this.stepOrderChangeNotification = stepOrderChangeNotification;
    }

    public boolean isForApprStatus() {
        return forApprStatus;
    }

    public void setForApprStatus(boolean forApprStatus) {
        this.forApprStatus = forApprStatus;
    }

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

    public boolean isFromChangeEvent() {
        return fromChangeEvent;
    }

    public void setFromChangeEvent(boolean fromChangeEvent) {
        this.fromChangeEvent = fromChangeEvent;
    }

    public Long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(Long changeEventNum) {
        this.changeEventNum = changeEventNum;
    }

    public Long getWorkOrderRevision() {
        return workOrderRevision;
    }

    public void setWorkOrderRevision(Long workOrderRevision) {
        this.workOrderRevision = workOrderRevision;
    }

    public void setWorkOrderInfo(GWorkOrders workOrder) {
        setWorkOrder(workOrder.getWorkOrder());
        setRoutingRev(workOrder.getAuditTrailRevision());
        setBusinessUnit(workOrder.getBusinessUnit());
        setChangeEventNum(workOrder.getChangeEventNum());
    }

    public void setAuthorInfo(UserInfo userInfo) {
        setLoginId(userInfo.getLoginId());
        setFirstName(userInfo.getFirstName());
        setLastName(userInfo.getLastName());
    }

    public List<WorkOrderOperationStepModifiedResponseDTO> getUpdatedSteps() {
        return updatedSteps;
    }

    public void setUpdatedSteps(List<WorkOrderOperationStepModifiedResponseDTO> updatedSteps) {
        this.updatedSteps = updatedSteps;
    }

    public Long getHoldStepOrder() {
        return holdStepOrder;
    }

    public void setHoldStepOrder(Long holdStepOrder) {
        this.holdStepOrder = holdStepOrder;
    }

    public Long getHoldStepOrderSub() {
        return holdStepOrderSub;
    }

    public void setHoldStepOrderSub(Long holdStepOrderSub) {
        this.holdStepOrderSub = holdStepOrderSub;
    }


    @Override
    public String toString() {
        return "WorkOrderUpdateNotificationDTO{" +
                "workOrder='" + workOrder + '\'' +
                ", loginId='" + loginId + '\'' +
                ", firstName='" + firstName + '\'' +
                ", lastName='" + lastName + '\'' +
                ", operationStep='" + operationStep + '\'' +
                ", forWOInst=" + forWOInst +
                ", routingRev=" + routingRev +
                ", businessUnit='" + businessUnit + '\'' +
                ", forApprStatus=" + forApprStatus +
                ", changeEventNum=" + changeEventNum +
                ", fromChangeEvent=" + fromChangeEvent +
                ", workOrderRevision=" + workOrderRevision +
                ", stepOrderChangeNotification=" + stepOrderChangeNotification +
                ", holdStepOrder=" + holdStepOrder +
                ", holdStepOrderSub=" + holdStepOrderSub +
                ", updatedSteps=" + updatedSteps +
                '}';
    }
}
