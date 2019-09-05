// LINT_TAG A70AD025F083F01375403A8287227EBAF415022B32CA60BCB84CFD2D56D256F7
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
