// LINT_TAG 91CF2E2E2F6D0E16FF8D3B0D3C151488FEDF576C594422E98CD00375CE2E4878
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
