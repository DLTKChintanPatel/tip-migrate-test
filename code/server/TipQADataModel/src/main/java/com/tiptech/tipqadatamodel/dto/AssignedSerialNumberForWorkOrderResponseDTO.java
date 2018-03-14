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

    public List<AssignedSerialNumberForWorkOrderDTO> getAssignedSerialNumberList() {
        return assignedSerialNumberList;
    }

    public void setAssignedSerialNumberList(List<AssignedSerialNumberForWorkOrderDTO> assignedSerialNumberList) {
        this.assignedSerialNumberList = assignedSerialNumberList;
    }
    
    
}
