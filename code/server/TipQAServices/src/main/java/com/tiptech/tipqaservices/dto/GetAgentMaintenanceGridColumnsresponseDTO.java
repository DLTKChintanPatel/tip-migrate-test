// LINT_TAG A63DC7EA403B67C8A919FEF04FC101A624F3F1861839C0DC9FCBDD98DB9D566F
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
