// LINT_TAG 11361EF6813828218327AD43802A2FAE5E0242DBFCA2550AF2CCFF42C6D1C148
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class ToolCurrentlyInUseWorkCenterGroupByDTO {
    private String workCenter;
    private List<ToolCurrentlyInUseGenericSubReportDTO> subGroups;

    public ToolCurrentlyInUseWorkCenterGroupByDTO() {
    }

    public ToolCurrentlyInUseWorkCenterGroupByDTO(String workCenter, List<ToolCurrentlyInUseGenericSubReportDTO> subGroups) {
        this.workCenter = workCenter;
        this.subGroups = subGroups;
    }
    
    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public List<ToolCurrentlyInUseGenericSubReportDTO> getSubGroups() {
        return subGroups;
    }

    public void setSubGroups(List<ToolCurrentlyInUseGenericSubReportDTO> subGroups) {
        this.subGroups = subGroups;
    }
}
