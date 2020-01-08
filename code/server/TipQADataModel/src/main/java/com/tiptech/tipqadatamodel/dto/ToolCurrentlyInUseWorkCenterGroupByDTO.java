// LINT_TAG 7E2E565B14BD5C072EEE5A88EF05F739C2CEC5B5662E3D5E0A5316C96FCA763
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
