// LINT_TAG 1B4569E14D7BD453B0AEA0640F03F72356BCF5EAB615B74B915BF4A415A563D1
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
