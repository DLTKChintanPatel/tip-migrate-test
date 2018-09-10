// LINT_TAG BA3667B1A6B8695860ECC43803EFF13A2C0BEA35FB7816FDDB548EDD58E20857
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AssignedSerialNumberForWorkOrderResponseDTO extends BaseDTO{
    private List<AssignedSerialNumberForWorkOrderDTO> assignedSerialNumberList;
    private String messageData;

    public List<AssignedSerialNumberForWorkOrderDTO> getAssignedSerialNumberList() {
        return assignedSerialNumberList;
    }

    public void setAssignedSerialNumberList(List<AssignedSerialNumberForWorkOrderDTO> assignedSerialNumberList) {
        this.assignedSerialNumberList = assignedSerialNumberList;
    }

    public String getMessageData() {
        return messageData;
    }

    public void setMessageData(String messageData) {
        this.messageData = messageData;
    }
    
    
}
