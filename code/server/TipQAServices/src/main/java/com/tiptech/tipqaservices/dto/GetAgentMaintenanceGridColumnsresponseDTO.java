// LINT_TAG 86875071332E9F53CE34418985B6B5AD6E8B572EE3E50B866332E5F37607BC0B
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
