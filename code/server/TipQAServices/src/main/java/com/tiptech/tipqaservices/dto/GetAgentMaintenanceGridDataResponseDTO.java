// LINT_TAG FF1425927DFA315C851B8E253CA135015D837C2B8778720060039C4750027773
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GetAgentMaintenanceGridDataResponseDTO extends BaseDTO{
    GetAgentMaintenanceGridGenericDataDTO gridData;

    public GetAgentMaintenanceGridGenericDataDTO getGridData() {
        return gridData;
    }

    public void setGridData(GetAgentMaintenanceGridGenericDataDTO gridData) {
        this.gridData = gridData;
    }

}
