// LINT_TAG CA701DC8B93510FC5CB45C53110A803E165837B055D202D77950FA9DC1DCF28A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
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
    private String priority;
    private boolean cloneInstructions;
    private String projectDesc;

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

    public boolean isNew() {
        return isNew;
    }

    public void setNew(boolean aNew) {
        isNew = aNew;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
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
}
