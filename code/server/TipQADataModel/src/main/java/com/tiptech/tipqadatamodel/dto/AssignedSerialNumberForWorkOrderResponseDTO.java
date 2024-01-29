// LINT_TAG A4C364EADD43FAE34B554A6A6FB14AD816EC7B843070BDC23E393CC1C73500C9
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
