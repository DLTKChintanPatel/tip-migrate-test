// LINT_TAG F8448F3D56228DD144B7D0AD5071754A837449C93F80109CBD9FCF65F0AAD120
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class GetAgentMaintenanceGridColumnsresponseDTO extends BaseDTO {
    private List<List<AgnetMaintenanceGridDynamicColumnDTO>> columns;

    public List<List<AgnetMaintenanceGridDynamicColumnDTO>> getColumns() {
        return columns;
    }

    public void setColumns(List<List<AgnetMaintenanceGridDynamicColumnDTO>> columns) {
        this.columns = columns;
    }
}
