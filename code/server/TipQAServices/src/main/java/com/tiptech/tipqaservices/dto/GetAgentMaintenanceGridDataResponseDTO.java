// LINT_TAG 5EA89662D63FA79BE164F5659EC08D9DBDF67455C8255020A3D918850BDB9228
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
