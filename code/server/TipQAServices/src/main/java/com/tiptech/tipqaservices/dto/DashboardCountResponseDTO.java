// LINT_TAG 25B965D350231DDAC4E0B6DDAC9ECF11CF8B95A8F38EE3D5550366B16D6F3DCE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DashboardActionCountDTO;
import com.tiptech.tipqadatamodel.dto.DashboardApprGrpCountDTO;
import com.tiptech.tipqadatamodel.dto.DashboardCallBoardCountDTO;

import java.util.List;

/**
 *
 * @author Paul
 */
public class DashboardCountResponseDTO extends BaseDTO {

    private List<DashboardActionCountDTO> dashboardAssignedToCountList;
    private List<DashboardApprGrpCountDTO> dashboardApprGroupCountList;
    private List<DashboardCallBoardCountDTO> dashboardCallBoardCountList;

    public DashboardCountResponseDTO() {
        super();
    }

    public List<DashboardActionCountDTO> getDashboardAssignedToCountList() {
        return dashboardAssignedToCountList;
    }

    public void setDashboardAssignedToCountList(List<DashboardActionCountDTO> dashboardAssignedToCountList) {
        this.dashboardAssignedToCountList = dashboardAssignedToCountList;
    }

    public List<DashboardApprGrpCountDTO> getDashboardApprGroupCountList() {
        return dashboardApprGroupCountList;
    }

    public void setDashboardApprGroupCountList(List<DashboardApprGrpCountDTO> dashboardApprGroupCountList) {
        this.dashboardApprGroupCountList = dashboardApprGroupCountList;
    }

    public List<DashboardCallBoardCountDTO> getDashboardCallBoardCountList() {
        return dashboardCallBoardCountList;
    }

    public void setDashboardCallBoardCountList(List<DashboardCallBoardCountDTO> dashboardCallBoardCountList) {
        this.dashboardCallBoardCountList = dashboardCallBoardCountList;
    }
}
