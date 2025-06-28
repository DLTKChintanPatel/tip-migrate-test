/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author aef
 */
public class WorkOrderSnOperationsDTO {
    private String serialNum;
    private List<SnOperationsDTO> operationList;

    public WorkOrderSnOperationsDTO(){
        this.operationList = new ArrayList<SnOperationsDTO>();
    }
    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public List<SnOperationsDTO> getOperationList() {
        return operationList;
    }

    public void setOperationList(List<SnOperationsDTO> operationList) {
        this.operationList = operationList;
    }
    
    
}
