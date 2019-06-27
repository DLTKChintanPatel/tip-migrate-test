// LINT_TAG CFD4FCD1C9C4676E9A2B774E2EB9E3F2173B1B821D581BC265CBBC50FD02771F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.OpCritRequiredTools;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class WorkOrderOperationsListResponseDTO extends BaseDTO{
    private List<WorkOrderOperationsResponseDTO> workOrderOperationsList;
    private List<SFEToolUsageDTO> sfeToolUsage;
    private List<OpCritRequiredTools> requiredToolsList;

    public WorkOrderOperationsListResponseDTO() {
    }

    public List<SFEToolUsageDTO> getSfeToolUsage() {
        return sfeToolUsage;
    }

    public List<OpCritRequiredTools> getRequiredToolsList() {
        return requiredToolsList;
    }

    public void setSfeToolUsage(List<SFEToolUsageDTO> sfeToolUsage) {
        this.sfeToolUsage = sfeToolUsage;
    }

    public void setRequiredToolsList(List<OpCritRequiredTools> requiredToolsList) {
        this.requiredToolsList = requiredToolsList;
    }
    

    public List<WorkOrderOperationsResponseDTO> getWorkOrderOperationsList() {
        return workOrderOperationsList;
    }

    public void setWorkOrderOperationsList(List<WorkOrderOperationsResponseDTO> workOrderOperationsList) {
        this.workOrderOperationsList = workOrderOperationsList;
    }
    
    
}
