// LINT_TAG 5E5489A21A3ADCFF0045B075790B75761E8876603527C1318C8D3E2C2C96C83E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class ToolCurrentlyInUseFactoryCodeGroupByDTO {
    private String factoryCode;
    private List<ToolCurrentlyInUseWorkCenterGroupByDTO> workCenterSubGroups;

    public ToolCurrentlyInUseFactoryCodeGroupByDTO() {
    }
    
    public ToolCurrentlyInUseFactoryCodeGroupByDTO(String factoryCode, List<ToolCurrentlyInUseWorkCenterGroupByDTO> workCenterSubGroups) {
        this.factoryCode = factoryCode;
        this.workCenterSubGroups = workCenterSubGroups;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public List<ToolCurrentlyInUseWorkCenterGroupByDTO> getWorkCenterSubGroups() {
        return workCenterSubGroups;
    }

    public void setWorkCenterSubGroups(List<ToolCurrentlyInUseWorkCenterGroupByDTO> workCenterSubGroups) {
        this.workCenterSubGroups = workCenterSubGroups;
    }
}
