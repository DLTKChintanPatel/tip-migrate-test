// LINT_TAG 980941F1B2F4420A5C56A17EE5A825EB1BA5439152068432CA7D47C92CCFBB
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
