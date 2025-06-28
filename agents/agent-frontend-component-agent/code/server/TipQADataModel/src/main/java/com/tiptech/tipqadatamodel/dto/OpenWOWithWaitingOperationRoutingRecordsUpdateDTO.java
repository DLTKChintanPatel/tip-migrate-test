/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class OpenWOWithWaitingOperationRoutingRecordsUpdateDTO extends BaseDTO{
    private List<OpenWOWaitingOperationRoutingRecordResponseDTO> openWOWaitingOperationRoutingList;
    private GOperation operationRecord;
    
    public List<OpenWOWaitingOperationRoutingRecordResponseDTO> getOpenWOWaitingOperationRoutingList() {
        return openWOWaitingOperationRoutingList;
    }

    public void setOpenWOWaitingOperationRoutingList(List<OpenWOWaitingOperationRoutingRecordResponseDTO> openWOWaitingOperationRoutingList) {
        this.openWOWaitingOperationRoutingList = openWOWaitingOperationRoutingList;
    }

    public GOperation getOperationRecord() {
        return operationRecord;
    }

    public void setOperationRecord(GOperation operationRecord) {
        this.operationRecord = operationRecord;
    }




    
    
}
