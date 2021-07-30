// LINT_TAG AB7C29396A2C90867D70AFBCD0BCE9671CE00991F9A76BBE4B51ABDD3E082741
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SFEDashboardWorkAssignmentsResponseDTO extends  BaseDTO {

    private List<SFEDashboardWorkAssignmentsDataDTO> sfeWorkAssignmentsDataList;

    public List<SFEDashboardWorkAssignmentsDataDTO> getSfeWorkAssignmentsDataList() {
        return sfeWorkAssignmentsDataList;
    }

    public void setSfeWorkAssignmentsDataList(List<SFEDashboardWorkAssignmentsDataDTO> sfeWorkAssignmentsDataList) {
        this.sfeWorkAssignmentsDataList = sfeWorkAssignmentsDataList;
    }
}
