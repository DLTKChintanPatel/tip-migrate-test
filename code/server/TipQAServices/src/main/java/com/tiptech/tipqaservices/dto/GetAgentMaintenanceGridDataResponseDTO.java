// LINT_TAG 1D069CC562C8FCA0DCAEDA08D2F29C2995BA898830E2735DF996884C28E6B6B1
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
