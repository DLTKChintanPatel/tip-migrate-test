/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class MassRecordLockRequestDTO {
    private List<RecordLockingRequestDTO> recordLokingList;
    private String operationType;

    public List<RecordLockingRequestDTO> getRecordLokingList() {
        return recordLokingList;
    }

    public void setRecordLokingList(List<RecordLockingRequestDTO> recordLokingList) {
        this.recordLokingList = recordLokingList;
    }

    public String getOperationType() {
        return operationType;
    }

    public void setOperationType(String operationType) {
        this.operationType = operationType;
    }
    
    
    
}
