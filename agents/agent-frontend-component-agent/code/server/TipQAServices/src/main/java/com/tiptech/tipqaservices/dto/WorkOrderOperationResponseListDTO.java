// LINT_TAG AFB29B521A71EE5BCECDE4569D04D6FABC47C37F256F51EF4B79022553922DF6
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
