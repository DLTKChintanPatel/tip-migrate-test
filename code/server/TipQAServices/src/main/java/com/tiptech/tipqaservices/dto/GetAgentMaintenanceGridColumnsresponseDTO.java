// LINT_TAG 85548248F1114436F29E28B2BA658FC98826D84364CF7D9473029E801FEC8A47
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
