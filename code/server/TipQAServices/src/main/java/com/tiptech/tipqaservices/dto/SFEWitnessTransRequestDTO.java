/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author aef
 */
public class SFEWitnessTransRequestDTO extends BaseDTO{
    private boolean isSerialized;
    private String workOrder;
    private String businessUnit;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private Long quantity;
    private List<String> serialNums;
    private String witnessId;
    private Long witnessAttachmentGroup;

    public boolean isIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(boolean isSerialized) {
        this.isSerialized = isSerialized;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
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

    public Long getQuantity() {
        return quantity;
    }

    public void setQuantity(Long quantity) {
        this.quantity = quantity;
    }

    public List<String> getSerialNums() {
        return serialNums;
    }

    public void setSerialNums(List<String> serialNums) {
        this.serialNums = serialNums;
    }

    public String getWitnessId() {
        return witnessId;
    }

    public void setWitnessId(String WitnessId) {
        this.witnessId = WitnessId;
    }

    public Long getWitnessAttachmentGroup() {
        return witnessAttachmentGroup;
    }

    public void setWitnessAttachmentGroup(Long witnessAttachmentGroup) {
        this.witnessAttachmentGroup = witnessAttachmentGroup;
    }
    

}
