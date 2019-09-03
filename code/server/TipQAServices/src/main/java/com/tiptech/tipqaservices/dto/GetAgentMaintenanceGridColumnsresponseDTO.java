// LINT_TAG 759357D6D50E51872C03767F88AA61E7311459C0D801F9B73496D91E94F16FCE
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
