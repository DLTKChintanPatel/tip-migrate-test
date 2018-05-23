/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author aef
 */
public class WorkOrderSnOperationsListResponseDTO extends BaseDTO{
    private List<WorkOrderSnOperationsDTO> snOperationList;

    public WorkOrderSnOperationsListResponseDTO(){
        this.snOperationList = new ArrayList<WorkOrderSnOperationsDTO>();
    }
    public List<WorkOrderSnOperationsDTO> getSnOperationList() {
        return snOperationList;
    }

    public void setSnOperationList(List<WorkOrderSnOperationsDTO> snOperationList) {
        this.snOperationList = snOperationList;
    }
    
}
