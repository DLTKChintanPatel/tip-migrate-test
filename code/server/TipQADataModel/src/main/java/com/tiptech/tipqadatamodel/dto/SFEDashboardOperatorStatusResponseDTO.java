package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SFEDashboardOperatorStatusResponseDTO extends  BaseDTO {

    private List<SFEDashboardOperatorDataDTO> sfeDashboardOperatorStatusDTOList;

    public SFEDashboardOperatorStatusResponseDTO() {
        super();
    }

    public List<SFEDashboardOperatorDataDTO> getDashboardAssignedToCountList() {
        return sfeDashboardOperatorStatusDTOList;
    }

    public void setDashboardAssignedToCountList(List<SFEDashboardOperatorDataDTO> dashboardAssignedToCountList) {
        this.sfeDashboardOperatorStatusDTOList = dashboardAssignedToCountList;
    }

//    public List<DashboardApprGrpCountDTO> getDashboardApprGroupCountList() {
//        return dashboardApprGroupCountList;
//    }
//
//    public void setDashboardApprGroupCountList(List<DashboardApprGrpCountDTO> dashboardApprGroupCountList) {
//        this.dashboardApprGroupCountList = dashboardApprGroupCountList;
//    }

}
