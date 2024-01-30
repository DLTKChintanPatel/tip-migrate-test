// LINT_TAG D7E56E71863F8600A8E6A1A1285E83797C4BEEA6FF85A7E4DE2E965813D7C5DA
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
