// LINT_TAG ABE8E8190E465457DD110CEDBDCE1141ADDB0F09FE84CED8F4152B6B83D44B5B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.SerialOperationStepRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultTextDTO;
import org.apache.commons.lang3.StringUtils;

import java.util.List;

/**
 *
 * @author Anand
 */
public class SaveWorkOrderDataRequestDTO {
    private String businessUnit;
    private boolean isNew;
    private boolean skipSpecificRouting;
    private boolean specificRoutingInit;
    private GWorkOrders workOrderRecord;
    private List<WoOpStepResultTextDTO> woOperationStepsList;
    private List<WoOpStepResultTextDTO> initWoOperationStepsList;
    private List<SerialOperationStepRelationRequestDTO> serialOperationStepRelationList;
    private String priority;
    private boolean cloneInstructions;

    private boolean fromSfeWorkInstructionScreen;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isSkipSpecificRouting() {
        return skipSpecificRouting;
    }

    public void setSkipSpecificRouting(boolean skipSpecificRouting) {
        this.skipSpecificRouting = skipSpecificRouting;
    }

    public boolean isSpecificRoutingInit() {
        return specificRoutingInit;
    }

    public void setSpecificRoutingInit(boolean specificRoutingInit) {
        this.specificRoutingInit = specificRoutingInit;
    }

    public GWorkOrders getWorkOrderRecord() {
        return workOrderRecord;
    }

    public void setWorkOrderRecord(GWorkOrders workOrderRecord) {
        this.workOrderRecord = workOrderRecord;
    }

//    public List<WoOpStepResultDTO> getWoOperationStepsList() {
//        return woOperationStepsList;
//    }

//    public void setWoOperationStepsList(List<WoOpStepResultDTO> woOperationStepsList) {
//        this.woOperationStepsList = woOperationStepsList;
//    }

    public List<WoOpStepResultTextDTO> getWoOperationStepsList() {
        return woOperationStepsList;
    }

    public void setWoOperationStepsList(List<WoOpStepResultTextDTO> woOperationStepsList) {
        this.woOperationStepsList = woOperationStepsList;
    }

    public List<WoOpStepResultTextDTO> getInitWoOperationStepsList() {
        return initWoOperationStepsList;
    }

    public void setInitWoOperationStepsList(List<WoOpStepResultTextDTO> initWoOperationStepsList) {
        this.initWoOperationStepsList = initWoOperationStepsList;
    }

    public List<SerialOperationStepRelationRequestDTO> getSerialOperationStepRelationList() {
        return serialOperationStepRelationList;
    }

    public void setSerialOperationStepRelationList(List<SerialOperationStepRelationRequestDTO> serialOperationStepRelationList) {
        this.serialOperationStepRelationList = serialOperationStepRelationList;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public boolean isCloneInstructions() {
        return cloneInstructions;
    }

    public void setCloneInstructions(boolean cloneInstructions) {
        this.cloneInstructions = cloneInstructions;
    }

    public boolean validate() {
        StringBuffer message = new StringBuffer(500);

        String workOrder = null;
        if ( workOrderRecord != null ) {
            workOrder = workOrderRecord.getWorkOrder();
        }
        if ( StringUtils.isEmpty(workOrder) ) {
            if ( message.length() == 0 ) {
                message.append("Expects a value for the following :");
                message.append("\nReceived the values :");
            }
            message.append("\nWork Order : ").append(workOrder);

        }
        if ( StringUtils.isEmpty(businessUnit) ) {
            if ( message.length() == 0 ) {
                message.append("Expects a value for the following :");
                message.append("\nReceived the values :");
            }
            message.append("\nBusiness Unit : ").append(businessUnit);
        }

        if ( message.length() > 0 ) {
            throw new IllegalArgumentException(message.toString());
        }

        return true;
    }

    public boolean isFromSfeWorkInstructionScreen() {
        return fromSfeWorkInstructionScreen;
    }

    public void setFromSfeWorkInstructionScreen(boolean fromSfeWorkInstructionScreen) {
        this.fromSfeWorkInstructionScreen = fromSfeWorkInstructionScreen;
    }
}
