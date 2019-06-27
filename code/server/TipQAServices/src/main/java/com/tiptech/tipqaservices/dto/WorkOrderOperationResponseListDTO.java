// LINT_TAG CA3E0CEF0B10AFD80E3973228264ECA3F43DE1778D729BAAB0C33A06E6CE72D6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.WorkOrderOperationResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author mob
 */
public class WorkOrderOperationResponseListDTO extends BaseDTO {
    
    private List<WorkOrderOperationResponseDTO> workOrderOperations;

    public List<WorkOrderOperationResponseDTO> getWorkOrderOperations() {
        return workOrderOperations;
    }

    public void setWorkOrderOperations(List<WorkOrderOperationResponseDTO> workOrderOperations) {
        this.workOrderOperations = workOrderOperations;
    }

}
